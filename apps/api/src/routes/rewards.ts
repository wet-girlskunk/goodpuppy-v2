import { Router } from "express";
import { eq, and, asc, desc, sql } from "drizzle-orm";
import { db } from "../db/client";
import { rewards, redemptions, groupMemberships, ledger } from "@goodpuppy/shared/src/db/schema";
import { requireAuth } from "../middleware/auth";
import { getMembership } from "../plugins/membershipUtils";
import { CreateRewardSchema, GivePointsSchema, LedgerEntrySchema, UpdateRewardSchema } from "@goodpuppy/shared";
import { authLimiter, userLimiter, sensitiveLimiter, getLimiter, updateCreateLimiter } from "../middleware/rateLimit";
import { queryUuid, param } from "../middleware/params";

const router = Router();

router.get("/api/rewards", requireAuth, getLimiter, async (req, res) => {
    const groupId = queryUuid(req, "group")
    if (!groupId) return res.status(400).json({ error: "missing_group" });
    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({ error: "not_a_member" });

    const records = await db
        .select({ rewardId: rewards.rewardId, title: rewards.title, description: rewards.description, price: rewards.price, offeredBy: rewards.offeredBy, offeredByName: groupMemberships.name, })
        .from(rewards)
        .innerJoin(groupMemberships, eq(rewards.offeredBy, groupMemberships.membershipId))
        .where(eq(rewards.groupId, groupId))
        .orderBy(desc(rewards.createdAt));
    res.status(200).json({ rewards: records });
})

router.post("/api/rewards", requireAuth, updateCreateLimiter, async (req, res) => {
    const parsed = CreateRewardSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({ error: "validation_error", fields });
    }
    const { groupId, title, description, price } = parsed.data;
    const membership = await getMembership(groupId, req.userId!);

    //checks
    if (!membership) return res.status(403).json({ error: "not_a_member" });
    if (membership.role === "pet") return res.status(403).json({ error: "insufficient_privileges" });

    const [reward] = await db.insert(rewards).values({ groupId, title, description, price: price.toString(), offeredBy: membership.membershipId, }).returning();
    res.status(200).json({ reward:{...reward, offeredByName: membership.name} });
})

router.post("/api/rewards/:rewardId/redeem", requireAuth, userLimiter, async (req, res) => {
    const rewardId = param(req, "rewardId");
    const [reward] = await db.select({ groupId: rewards.groupId, price: rewards.price, title: rewards.title }).from(rewards).where(eq(rewards.rewardId, rewardId)).limit(1);
    if (!reward) return res.status(404).json({ error: "reward_not_found" });
    const membership = await getMembership(reward.groupId, req.userId!);
    if (!membership) return res.status(403).json({ error: "not_a_member" });
    if (membership.role !== "pet") return res.status(403).json({ error: "insufficient_privileges" });

    const [balanceRecord] = await db.select({ total: sql<string>`COALESCE(SUM(${ledger.quant}::numeric), 0)` }).from(ledger).where(and(eq(ledger.groupId, reward.groupId), eq(ledger.givenTo, membership.membershipId)));
    const balance = Number(balanceRecord?.total ?? "0");
    const price = Number(reward.price);
    if (balance < price) return res.status(422).json({ error: "insufficient_points" });

    const trans = await db.transaction(async (tx) => {
        const [ledgerEntry] = await tx.insert(ledger).values({ groupId: reward.groupId, givenBy: membership.membershipId, givenTo: membership.membershipId, quant: (-price).toString(), type: "redemption", reason: reward.title }).returning();
        const [redemption] = await tx.insert(redemptions).values({ groupId: reward.groupId, rewardId, redeemedBy: membership.membershipId }).returning();
        return { ledgerEntry, redemption };
    })

    res.status(201).json(trans);
})

router.patch("/api/rewards/:rewardId", requireAuth, updateCreateLimiter, async (req, res) => {
    const rewardId = param(req, "rewardId");
    const parsed = UpdateRewardSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({ error: "validation_error", fields });
    }

    const [existingReward] = await db.select({ groupId: rewards.groupId }).from(rewards).where(eq(rewards.rewardId, rewardId)).limit(1);
    if (!existingReward) return res.status(404).json({ error: "reward_not_found" });
    //need2 get existing reward first to infer groupId for below

    const membership = await getMembership(existingReward.groupId, req.userId!);
    if (!membership) return res.status(403).json({ error: "not_a_member" });
    if (membership.role === "pet") return res.status(403).json({ error: "insufficient_privileges" });

    const updates: Record<string, unknown> = {}; //we might not need to update everything, but frontend already has all data so can autopop the update modal and just send all, but shld allow for empty fields here
    if (parsed.data.title !== undefined) updates.title = parsed.data.title;
    if (parsed.data.description !== undefined) updates.description = parsed.data.description;
    if (parsed.data.price !== undefined) updates.price = parsed.data.price.toString();
    if (Object.keys(updates).length === 0) return res.status(400).json({ error: "no_fields_to_update" });
    const [updatedReward] = await db.update(rewards).set(updates).where(eq(rewards.rewardId, rewardId)).returning();

    res.status(200).json({ reward: updatedReward })
})

router.delete("/api/rewards/:rewardId", requireAuth, sensitiveLimiter, async (req, res) => {
    const rewardId = param(req, "rewardId");
    const [existingReward] = await db.select({ groupId: rewards.groupId }).from(rewards).where(eq(rewards.rewardId, rewardId)).limit(1);
    if (!existingReward) return res.status(404).json({ error: "reward_not_found" });

    const membership = await getMembership(existingReward.groupId, req.userId!);
    if (!membership) return res.status(403).json({ error: "not_a_member" });
    if (membership.role === "pet") return res.status(403).json({ error: "insufficient_privileges" });

    await db.delete(rewards).where(eq(rewards.rewardId, rewardId));
    res.status(204).send();
})

export default router;
import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {db} from "../db/client";
import {rewards, redemptions, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";
import {getMembership} from "../plugins/getMembership";
import {CreateRewardSchema, GivePointsSchema, LedgerEntrySchema} from "@goodpuppy/shared";

const router = Router();

router.get("/api/rewards", requireAuth, async(req, res) =>{
    const groupId = req.query.group as string | undefined;
    if (!groupId) return res.status(400).json({error: "missing_group"});
    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});

    const records = await db
        .select({rewardId: rewards.rewardId, title: rewards.title, description: rewards.description, price: rewards.price, offeredBy: rewards.offeredBy, offeredByName: groupMemberships.name,})
        .from(rewards)
        .innerJoin(groupMemberships, eq(rewards.offeredBy, groupMemberships.membershipId))
        .where(eq(rewards.groupId, groupId)); 
    res.status(200).json({rewards:records});
})

router.post("/api/rewards", requireAuth, async(req,res) =>{
    const parsed = CreateRewardSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({ error: "validation_error", fields });
    }
    const {groupId, title, description, price} = parsed.data;
    const membership = await getMembership(groupId, req.userId!);

    //checks
    if (!membership) return res.status(403).json({error:"not_a_member"});
    if (membership.role === "pet") return res.status(403).json({error:"insufficient_privileges"});

    const [reward] = await db.insert(rewards).values({groupId, title, description, price: price.toString(), offeredBy: membership.membershipId,}).returning();
    res.status(200).json({reward});
})

export default router;
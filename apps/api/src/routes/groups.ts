import {Router} from "express";
import {eq, and, asc, desc, sql, isNull} from "drizzle-orm";
import {db} from "../db/client";
import {groups, groupMemberships, ledger, rewards} from "@goodpuppy/shared/src/db/schema";
import {requireAuth} from "../middleware/auth";
import {CreateGroupSchema, GroupSchema, JoinGroupSchema, UpdateGroupSchema} from "@goodpuppy/shared";
import {randomUUID} from "node:crypto";
import { generateInvite } from "../plugins/inviteCode";
import {getMembership} from "../plugins/getMembership";
import { authLimiter, userLimiter, sensitiveLimiter, getLimiter } from "../middleware/rateLimit";


const router = Router();

router.get("/api/groups", requireAuth, getLimiter, async (req,res) => {
    const memberships = await db.select({
        groupId: groupMemberships.groupId,
        membershipId: groupMemberships.membershipId,
        role: groupMemberships.role,
        petLabel: groupMemberships.petLabel,
        groupName: groups.name,
        displayName: groupMemberships.name,
        inviteCode: groups.inviteCode,
    })
    .from(groupMemberships)
    .innerJoin(groups, eq(groups.groupId, groupMemberships.groupId))
    .where(and(eq(groupMemberships.userId, req.userId!), isNull(groupMemberships.leftAt)));

    res.json({ groups: memberships });
})

router.post("/api/groups", requireAuth, sensitiveLimiter, async (req,res) => {
    const parsed = CreateGroupSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;

        return res.status(400).json({error: "validation_error", fields});
    }

    const {name,currency} = parsed.data;
    const [groupRecord] = await db.insert(groups).values({groupId: randomUUID(),name: name,inviteCode: await generateInvite(),currency: currency}).returning();

    if (!groupRecord) return res.status(422).json({error:"failed_to_create"});  
    const [newMembership] = await db.insert(groupMemberships).values({userId: req.userId!, groupId: groupRecord.groupId, role: parsed.data.role,  name: parsed.data.displayName, petLabel: parsed.data.petLabel,}).returning();
    if (!newMembership) return res.status(422).json({error:"failed_to_join"});
    return res.json({groupRecord, newMembership});
})

router.get("/api/groups/members", requireAuth, getLimiter, async(req,res)=> {
    const groupId = req.query.group as string | undefined;
    if (!groupId) return res.status(400).json({error:"missing_group"});

    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});

    const members = await db.select({membershipId: groupMemberships.membershipId, name: groupMemberships.name, role:groupMemberships.role, petLabel:groupMemberships.petLabel}).from(groupMemberships).where(and(eq(groupMemberships.groupId, groupId), isNull(groupMemberships.leftAt)));
    res.json({members});
})

router.post("/api/groups/join", requireAuth, sensitiveLimiter, async (req,res)=>{
    const parsed = JoinGroupSchema.safeParse(req.body);
    if(!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }

    const [groupToJoin] = await db.select({groupId: groups.groupId, name: groups.name, inviteCode: groups.inviteCode}).from(groups).where(eq(groups.inviteCode, parsed.data.inviteCode.toLowerCase())).limit(1);
    if (!groupToJoin) {
        return res.status(422).json({error: "invalid_invite_code"});
    }
    const [newMembership] = await db.insert(groupMemberships).values({userId: req.userId!, groupId: groupToJoin.groupId, role: parsed.data.role,  name: parsed.data.displayName, petLabel: parsed.data.petLabel}).returning();
    if (!newMembership) return res.status(422).json({error:"failed_to_join"});
    return res.json({groupToJoin, newMembership});
})

router.patch("/api/groups/:groupId", requireAuth, sensitiveLimiter, async (req, res) => {
    const {groupId} = req.params;
    const parsed = UpdateGroupSchema.safeParse(req.body);
    if(!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }
    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});
    if(membership.role ==="pet") return res.status(403).json({error:"insufficient_privileges"});

    const [updatedGroup] = await db.update(groups).set({name:parsed.data.name, updatedAt:new Date()}).where(eq(groups.groupId, groupId)).returning();
    if(!updatedGroup) return res.status(404).json({error:"group_not_found"});

    res.status(200).json({groupRecord: updatedGroup})
})

router.post("/api/groups/:groupId/leave", requireAuth, sensitiveLimiter, async(req,res)=> {
    const {groupId} = req.params;
    const membership = await getMembership(groupId, req.userId!);
    if(!membership) return res.status(403).json({error:"not_a_member"});

    await db.update(groupMemberships).set({leftAt: new Date()}).where(eq(groupMemberships.membershipId, membership.membershipId));
    res.status(204).send();
});

router.delete("/api/groups/:groupId", requireAuth, sensitiveLimiter, async(req,res)=>{
    const {groupId} = req.params;
    const [existingGroup] = await db.select({groupId: groups.groupId}).from(groups).where(eq(groups.groupId, groupId)).limit(1);
    if (!existingGroup) return res.status(404).json({error:"group_not_found"});

    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});
    if (membership.role === "pet") return res.status(403).json({error:"insufficient_privileges"});

    await db.transaction(async(tx)=>{
        await tx.delete(ledger).where(eq(ledger.groupId, groupId));
        await tx.delete(rewards).where(eq(rewards.groupId, groupId));
        await tx.delete(groupMemberships).where(eq(groupMemberships.groupId, groupId));
        await tx.delete(groups).where(eq(groups.groupId, groupId));
    })
    return res.status(204).send();
});

export default router
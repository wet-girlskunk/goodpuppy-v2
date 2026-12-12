import {Router} from "express";
import {eq, and, asc, desc, sql, isNull, gt} from "drizzle-orm";
import {db} from "../db/client";
import {groups, groupMemberships, ledger, rewards, groupInvites} from "@goodpuppy/shared/src/db/schema";
import {requireAuth} from "../middleware/auth";
import {CreateGroupSchema, GroupSchema, JoinGroupSchema, UpdateGroupSchema, CreateInviteSchema, UpdateDisplayNameSchema, ValidateInviteCodeSchema} from "@goodpuppy/shared";
import {randomUUID} from "node:crypto";
import { generateInvite } from "../plugins/inviteCode";
import {getMembership, hasNoOwner} from "../plugins/membershipUtils";
import { authLimiter, userLimiter, sensitiveLimiter, getLimiter, updateCreateLimiter } from "../middleware/rateLimit";
import { validateUuidParams } from "../middleware/validateUuidParams";
import { param, queryUuid } from "../middleware/params";


const router = Router();

router.get("/api/groups", requireAuth, getLimiter, async (req,res) => {
    const memberships = await db.select({
        groupId: groupMemberships.groupId,
        membershipId: groupMemberships.membershipId,
        role: groupMemberships.role,
        petLabel: groupMemberships.petLabel,
        groupName: groups.name,
        displayName: groupMemberships.name,
    })
    .from(groupMemberships)
    .innerJoin(groups, eq(groups.groupId, groupMemberships.groupId))
    .where(and(eq(groupMemberships.userId, req.userId!), isNull(groupMemberships.leftAt)));

    res.json({ groups: memberships });
})

router.get("/api/groups/:groupId/invites", requireAuth, validateUuidParams("groupId"), getLimiter, async (req,res) => {
    const groupId = param(req, "groupId");
    if (!groupId) return res.status(400).json({error:"missing_group"});
    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});
    if (membership.role==="pet" &&!(await hasNoOwner(groupId))) return res.status(403).json({error:"insufficient_privileges"});

    const invites = await db.select({groupId: groupInvites.groupId, code: groupInvites.code}).from(groupInvites).where(eq(groupInvites.groupId, groupId))
    return res.json({invites})
})

router.post("/api/groups/:groupId/invite", requireAuth, validateUuidParams("groupId"), updateCreateLimiter, async(req,res)=>{
    const groupId = param(req, "groupId");
    const parsed = CreateInviteSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;

        return res.status(400).json({error: "validation_error", fields});
    }
    if (!groupId) return res.status(400).json({error:"missing_group"});
    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});
    // if (membership.role==="pet" &&!(await hasNoOwner(groupId))) return res.status(403).json({error:"insufficient_privileges"}); // decision to allow pets to invite users

    const [newInvite] = await db.insert(groupInvites).values({groupId: groupId, code: await generateInvite(), createdBy: req.userId!, expiresAt: new Date(Date.now() + (3*24*60*60*1000)), role: req.body.role}).returning();
    return res.json(newInvite)
})

router.post("/api/groups", requireAuth, updateCreateLimiter, async (req,res) => {
    const parsed = CreateGroupSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;

        return res.status(400).json({error: "validation_error", fields});
    }

    const {name,currency} = parsed.data;
    const [groupRecord] = await db.insert(groups).values({groupId: randomUUID(),name: name,currency: currency}).returning();

    if (!groupRecord) return res.status(422).json({error:"failed_to_create"});  
    const [newMembership] = await db.insert(groupMemberships).values({userId: req.userId!, groupId: groupRecord.groupId, role: parsed.data.role,  name: parsed.data.displayName, petLabel: parsed.data.petLabel,}).returning();
    if (!newMembership) return res.status(422).json({error:"failed_to_join"});
    return res.json({groupRecord, newMembership});
})

router.get("/api/groups/members", requireAuth, getLimiter, async(req,res)=> {
    const groupId = queryUuid(req, "group")
    if (!groupId) return res.status(400).json({error:"missing_group"});

    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error:"not_a_member"});

    const members = await db.select({membershipId: groupMemberships.membershipId, name: groupMemberships.name, role:groupMemberships.role, petLabel:groupMemberships.petLabel}).from(groupMemberships).where(and(eq(groupMemberships.groupId, groupId)));
    res.json({members});
})

router.post("/api/groups/join", requireAuth, updateCreateLimiter, async (req,res)=>{
    const parsed = JoinGroupSchema.safeParse(req.body);
    if(!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }
    const code = parsed.data.inviteCode.toLowerCase();

    const [invite] = await db.select({inviteId: groupInvites.id, groupId: groupInvites.groupId, role: groupInvites.role, groupName: groups.name}).from(groupInvites).innerJoin(groups, eq(groups.groupId, groupInvites.groupId)).where(and(eq(groupInvites.code, code), gt(groupInvites.expiresAt, new Date()))).limit(1);
    if (!invite) return res.status(422).json({error:"invalid_invite_code"})

    const existing = await getMembership(invite.groupId, req.userId!);
    if (existing) return res.status(409).json({error:"already_a_member"})

    const newMembership = await db.transaction(async(tx) =>{
        const [claimed] = await tx.update(groupInvites).set({usedAt: new Date(), usedBy: req.userId!}).where(eq(groupInvites.id, invite.inviteId)).returning({id: groupInvites.id});
        if (!claimed) return null;
        const [membership] = await tx.insert(groupMemberships).values({userId:req.userId!, groupId: invite.groupId, role: invite.role, name: parsed.data.displayName, petLabel: parsed.data.petLabel}).returning();
        return membership;
    })
    if (!newMembership) return res.status(422).json({error:"failed_to_join"});
    return res.json({groupToJoin:{groupId: invite.groupId, name: invite.groupName}, newMembership});
})

router.patch("/api/groups/:groupId", requireAuth, validateUuidParams("groupId"), updateCreateLimiter, async (req, res) => {
    const groupId = param(req, "groupId");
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

router.post("/api/groups/:groupId/leave", requireAuth, validateUuidParams("groupId"), sensitiveLimiter, async(req,res)=> {
    const groupId = param(req, "groupId");
    const membership = await getMembership(groupId, req.userId!);
    if(!membership) return res.status(403).json({error:"not_a_member"});

    await db.update(groupMemberships).set({leftAt: new Date()}).where(eq(groupMemberships.membershipId, membership.membershipId));
    res.status(204).send();
});

router.delete("/api/groups/:groupId", requireAuth, validateUuidParams("groupId"), sensitiveLimiter, async(req,res)=>{
    const groupId = param(req, "groupId");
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

router.patch("/api/displayName/:groupId", requireAuth, validateUuidParams("groupId"), updateCreateLimiter, async(req,res)=>{
    const groupId = param(req, "groupId");
    const parsed = UpdateDisplayNameSchema.safeParse(req.body);
    if (!parsed.success){
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }
    const existingMembership = await getMembership(groupId, req.userId!);
    if (!existingMembership) return res.status(304).json({error:"not_a_member"});

    const [updatedMembership] = await db.update(groupMemberships).set({name: parsed.data.displayName}).where(eq(groupMemberships.membershipId, existingMembership.membershipId)).returning();
    res.status(200).json({groupMembership: updatedMembership});
})

router.get("/api/groups/getInviteRole/:code", requireAuth, getLimiter, async (req,res)=>{
    const code = param(req, "code");
    if (!code){
        return res.status(400).json({error: "missing_code"});
    }
    const [inviteRow] = await db.select({code: groupInvites.code, role: groupInvites.role}).from(groupInvites).where(and(eq(groupInvites.code, code.toLowerCase()), gt(groupInvites.expiresAt, new Date()))).limit(1);
    if (!inviteRow) return res.status(404).json({error:"invite_not_found"});
    return res.status(200).json({role: inviteRow.role});
})

export default router
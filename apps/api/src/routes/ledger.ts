import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {alias} from "drizzle-orm/pg-core";
import {db} from "../db/client";
import {ledger, groupMemberships} from "@goodpuppy/shared/src/db/schema";
import {requireAuth} from "../middleware/auth";
import {GivePointsSchema, LedgerEntrySchema} from "@goodpuppy/shared";
import {getMembership} from "../plugins/getMembership"
import { authLimiter, userLimiter, sensitiveLimiter, getLimiter } from "../middleware/rateLimit";

const router = Router();

const givenByMember = alias(groupMemberships, "givenByMember");
const givenToMember = alias(groupMemberships, "givenToMember");

router.get("/api/ledger", requireAuth, getLimiter, async(req, res) =>{
    const groupId = req.query.group as string | undefined;
    if (!groupId) return res.status(400).json({error:"missing_group"});
    const [membership] = await db.select({membershipId: groupMemberships.membershipId, groupId: groupMemberships.groupId, role: groupMemberships.role}).from(groupMemberships).where(and(eq(groupMemberships.userId, req.userId!), eq(groupMemberships.groupId, groupId))).limit(1);
    if (!membership) return res.status(403).json({error:"not_a_member"});

    const latest = req.query.latest ? Number(req.query.latest) : undefined; // amount not required, but sensible limit applied at query level
    const where = membership.role === "pet" ? and(eq(ledger.groupId, membership.groupId), eq(ledger.givenTo, membership.membershipId)) : eq(ledger.groupId, membership.groupId); // display all members for owners, only pet for pet 

    const items = await db.select({id: ledger.id,groupId: ledger.groupId,givenBy: ledger.givenBy,givenByName: givenByMember.name,givenTo: ledger.givenTo,givenToName: givenToMember.name,quant: ledger.quant,type: ledger.type,reason: ledger.reason,created: ledger.created,updated: ledger.updated,}).from(ledger)
        .innerJoin(givenByMember, eq(ledger.givenBy, givenByMember.membershipId))
        .innerJoin(givenToMember, eq(ledger.givenTo, givenToMember.membershipId)).where(where).orderBy(desc(ledger.created)).limit(latest ?? 1000); // ill be surprised if we ever need > 1000

    res.json({ledgerEntries: items})
})

router.post("/api/ledger", requireAuth, userLimiter, async(req, res) =>{
    const parsed = GivePointsSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }

    const [requesterMembership] = await db.select({ membershipId: groupMemberships.membershipId, role: groupMemberships.role, name: groupMemberships.name }).from(groupMemberships).where(and(eq(groupMemberships.userId, req.userId!), eq(groupMemberships.groupId, parsed.data.groupId))).limit(1)
    if (!requesterMembership) return res.status(403).json({ error: "not_a_member" });
    // givenBy and givenTo within ledger table are membership id so we need to convert user id within req.userid to a member id for the revelant parsed.groupId

    if (requesterMembership.membershipId === parsed.data.givenTo) return res.status(422).json({error:"give_points_to_self"});
    // dont allow ppl to give themselves point

    if (requesterMembership.role === "pet") return res.status(403).json({error:"error_insufficient_priviliges"});
    // puppy cant give other puppies points

    const [targetMembership] = await db.select({memebrshipId: groupMemberships.membershipId, name: groupMemberships.name, role: groupMemberships.role}).from(groupMemberships).where(and(eq(groupMemberships.membershipId, parsed.data.givenTo), eq(groupMemberships.groupId, parsed.data.groupId))).limit(1);
    if (!targetMembership) return res.status(400).json({error:"target_not_found"});
    if (targetMembership.role !== "pet") return res.status(422).json({error:"can_only_give_to_pet"});

    const [ledgerEntry] = await db
        .insert(ledger)
        .values({
            groupId: parsed.data.groupId,
            givenBy: requesterMembership.membershipId,
            givenTo: parsed.data.givenTo,
            quant: parsed.data.amount.toString(),
            type: parsed.data.type,
            reason: parsed.data.reason,
        }).returning();

    return res.status(200).json({ledgerEntry:{...ledgerEntry, givenByName: requesterMembership.name, givenToName: targetMembership.name}});
})

router.get("/api/ledger/totals", requireAuth, getLimiter, async (req, res) => {
    const groupId = req.query.group as string | undefined;
    if (!groupId) return res.status(400).json({error: "missing_group"});

    const membership = await getMembership(groupId, req.userId!);
    if (!membership) return res.status(403).json({error: "not_a_member"});

    const where = membership.role === "pet" ? and(eq(groupMemberships.groupId, groupId), eq(groupMemberships.role, "pet"), eq(groupMemberships.membershipId, membership.membershipId)): and(eq(groupMemberships.groupId, groupId), eq(groupMemberships.role, "pet"));

    const totals = await db.select({membershipId: groupMemberships.membershipId,name: groupMemberships.name,total: sql<string>`COALESCE(SUM(${ledger.quant}::numeric), 0)`,}).from(groupMemberships).leftJoin(ledger, eq(ledger.givenTo, groupMemberships.membershipId)).where(where).groupBy(groupMemberships.membershipId, groupMemberships.name);

    res.json({totals});
});

export default router
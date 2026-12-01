import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {db} from "../db/client";
import {ledger, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";
import {GivePointsSchema, LedgerEntrySchema} from "@goodpuppy/shared";

const router = Router();

router.get("/api/ledger", requireAuth, async(req, res) =>{
    const groupId = req.query.group as string | undefined;

    const where = groupId ? and(eq(groupMemberships.userId, req.userId!), eq(groupMemberships.groupId, groupId)) : eq(groupMemberships.userId, req.userId!);

    const [membership] = await db.select({membershipId: groupMemberships.membershipId, groupId: groupMemberships.groupId}).from(groupMemberships).where(where).limit(1);
    if (groupId && !membership) return res.status(403).json({error:"not_a_member"});
    if (!membership) return res.json({items:[]}); // no group, therefore no ledgers

    const items = await db.select().from(ledger).where(eq(ledger.groupId, membership.groupId)).orderBy(desc(ledger.created));

    res.json({items})
})

router.post("/api/ledger", requireAuth, async(req, res) =>{
    const parsed = GivePointsSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }

    const [requesterMembership] = await db.select({ membershipId: groupMemberships.membershipId, role: groupMemberships.role }).from(groupMemberships).where(and(eq(groupMemberships.userId, req.userId!), eq(groupMemberships.groupId, parsed.data.groupId))).limit(1)
    if (!requesterMembership) return res.status(403).json({ error: "not_a_member" });
    // givenBy and givenTo within ledger table are membership id so we need to convert user id within req.userid to a member id for the revelant parsed.groupId

    if (requesterMembership.membershipId === parsed.data.givenTo) return res.status(422).json({error:"give_points_to_self"});
    // dont allow ppl to give themselves point

    if (requesterMembership.role === "pet") return res.status(403).json({error:"error_insufficient_priviliges"});
    // puppy cant give other puppies points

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

    return res.status(200).json({ledgerEntry})
})

export default router
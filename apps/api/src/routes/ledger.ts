import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {db} from "../db/client";
import {ledger, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";
import {LedgerEntrySchema} from "@goodpuppy/shared";

const router = Router();

router.get("/api/ledger", requireAuth, async(req, res) =>{
    const groupId = req.query.group as string | undefined;

    const where = groupId ? and(eq(groupMemberships.userId, req.userId!), eq(groupMemberships.groupId, groupId)) : eq(groupMemberships.userId, req.userId!);

    const [membership] = await db .select({membershipId: groupMemberships.membershipId, groupId: groupMemberships.groupId}).from(groupMemberships).where(where).limit(1);
    if (groupId && !membership) return res.status(403).json({error:"not_a_member"});
    if (!membership) return res.json({items:[]}); // no group, therefore no ledgers

    const items = await db.select().from(ledger).where(eq(ledger.groupId, membership.groupId)).orderBy(desc(ledger.created));

    res.json({items})
})

router.post("/api/ledger", requireAuth, async(req, res) =>{

}) 

export default router
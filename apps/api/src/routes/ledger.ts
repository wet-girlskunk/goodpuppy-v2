import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {db} from "../db/client";
import {ledger, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";

const router = Router();

router.get("/api/ledger", requireAuth, async(req, res) =>{
    const [membership] = await db .select({membershipId: groupMemberships.membershipId, groupId: groupMemberships.groupId}).from(groupMemberships).where(eq(groupMemberships.userId, req.userId!)).limit(1);
    if (!membership) return res.json({items:[]}); // no group, therefore no ledgers

    const items = await db.select().from(ledger).where(eq(ledger.groupId, membership.groupId)).orderBy(desc(ledger.created));

    res.json({items})
})

export default router
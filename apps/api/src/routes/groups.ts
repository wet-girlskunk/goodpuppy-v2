import {Router} from "express";
import {eq, and, asc, desc, sql, isNull} from "drizzle-orm";
import {db} from "../db/client";
import {groups, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";

const router = Router();

router.get("/api/groups", requireAuth, async (req,res) => {
    const memberships = await db.select({
        groupId: groupMemberships.groupId,
        membershipId: groupMemberships.membershipId,
        role: groupMemberships.role,
        petLabel: groupMemberships.petLabel,
        name: groups.name,
    })
    .from(groupMemberships)
    .innerJoin(groups, eq(groups.groupId, groupMemberships.groupId))
    .where(and(eq(groupMemberships.userId, req.userId!), isNull(groupMemberships.leftAt)));

    res.json({ groups: memberships });
})

router.post("/api/groups")

export default router
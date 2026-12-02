import {Router} from "express";
import {eq, and, asc, desc, sql, isNull} from "drizzle-orm";
import {db} from "../db/client";
import {groups, groupMemberships} from "../db/schema";
import {requireAuth} from "../middleware/auth";
import {CreateGroupSchema, GroupSchema} from "@goodpuppy/shared";
import {randomUUID} from "node:crypto";
import { generateInvite } from "../plugins/inviteCode";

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

router.post("/api/groups", requireAuth, async (req,res) => {
    const parsed = CreateGroupSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;

        return res.status(400).json({error: "validation_error", fields});
    }

    const {name,currency} = parsed.data;
    const [groupRecord] = await db.insert(groups).values({groupId: randomUUID(),name: name,inviteCode: await generateInvite(),currency: currency}).returning();

    if (!groupRecord) return res.status(422).json({error:"failed_to_create"});  
    return res.json({groupRecord});
})



router.patch("/api/groups/:groudId", requireAuth, async (req, res) => {

})

export default router
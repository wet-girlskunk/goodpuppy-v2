import {Router} from "express";
import {eq, and, asc, desc, sql} from "drizzle-orm";
import {db} from "../db/client";
import {requireAuth} from "../middleware/auth";
import { groupMemberships, users } from "../db/schema";

const router = Router();

router.delete("/api/users/me", requireAuth, async(req, res)=>{
    await db.transaction(async(tx)=>{
        await tx.update(groupMemberships).set({leftAt: new Date(), name:"Former member"}).where(eq(groupMemberships.userId, req.userId!));
        await tx.delete(users).where(eq(users.id, req.userId!));
    })
    res.status(204).send();
})

export default router;
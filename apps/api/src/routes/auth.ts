import { Router } from "express";
import bcrypt from "bcryptjs";
import {randomUUID} from "node:crypto";
import {eq} from "drizzle-orm";
import {db}from "../db/client";
import {users} from "../db/schema";
import {LoginSchema, RegisterSchema} from "@goodpuppy/shared";
import {sign, requireAuth} from "../middleware/auth";

const router = Router();
const DUMMY_HASH = bcrypt.hashSync("a-really-long-super-duper-secure-post-quantum-string", 12);

function userRecord(u: typeof users.$inferSelect) {
    const {password, tokenVersion, ...safe} = u;
    return safe;
}

router.post("/api/collections/users/auth-with-password", async (req, res) => {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({message:"Failed to authenticate", data:{}});

    const {identity, password} = parsed.data;
    const [user] = await db.select().from(users).where(eq(users.email, identity)).limit(1);

    const targetHash = user ? user.password : DUMMY_HASH;
    const isPasswordValid = await bcrypt.compare(password, targetHash);

    if (!user || !isPasswordValid) return res.status(400).json({message:"Failed to authenticate", data:{}});

    const token = sign({id: user.id, tokenVersion:user.tokenVersion});
    res.json({token, record:userRecord(user)});
})

export default router;
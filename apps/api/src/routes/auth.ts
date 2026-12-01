import { Router } from "express";
import bcrypt from "bcryptjs";
import {randomUUID} from "node:crypto";
import {eq} from "drizzle-orm";
import {db}from "../db/client";
import {users} from "../db/schema";
import {LoginSchema, RegisterSchema} from "@goodpuppy/shared";
import {sign, requireAuth} from "../middleware/auth";

const router = Router();
const DUMMY_HASH = bcrypt.hashSync("a-really-long-super-duper-secure-post-quantum-string", 12); // generate once at startup time. running at checktime will result in running bcrypt x2, creating space for timing attack in the other way 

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
    const isPasswordValid = await bcrypt.compare(password, targetHash); // prevent timing attacks

    if (!user || !isPasswordValid) return res.status(400).json({message:"Failed to authenticate", data:{}});

    const token = sign({id: user.id, tokenVersion:user.tokenVersion});
    res.json({token, record:userRecord(user)}); // only ever return from userRecord() as this strips password 
});

router.post("/api/collections/users/records", async (req, res) => {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) {
        const data: Record<string, {message:string}> = {};
        for (const issue of parsed.error.issues) data[issue.path[0]?.toString() ?? "message"] = {message: issue.message};
        return res.status(400).json({message: "Failed to create reocrd",data});
    }

    const {email, password, name, avatar_key, lang} = parsed.data; // avatar key likely to become 'theme' or similar in 2.1 or 3.0
    const [existingRecord] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (existingRecord) return res.status(400).json({message: "Failed to create record", data:{email:{message: "E-Mail address already registered!"}}});

    const hash = await bcrypt.hash(password, 12); // 12 throughout, in-line w/ legay pocketbase system
    const [user] = await db.insert(users).values({id: randomUUID(), email, password: hash, name, avatarKey: avatar_key, lang: "en", verified: false, tokenVersion: 0}).returning(); // currently only english available, so no point sending anything else. can be changed later if we get translators
    /* RILEY TODO: no `created` is passed here. so whilst yes, it works,
    this is incomplete. either amend db to GENERATE create_at at PG level
    or send unix timestamp w/ rest of payload. */


    res.status(200).json(userRecord(user)); // strip password again
});

router.post("/api/collections/users/auth-refresh", requireAuth, async (req, res) => {
  const [user] = await db.select().from(users).where(eq(users.id, req.userId!)).limit(1);
  if (!user || user.tokenVersion !== req.tokenVersion) return res.status(401).json({message: "Failed to authenticate", data: {}}); //invalid after pw reset

  const token = sign({id: user.id, tokenVersion: user.tokenVersion});
  res.json({ token, record: userRecord(user) });
});

export default router;
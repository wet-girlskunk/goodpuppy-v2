import { Router } from "express";
import bcrypt from "bcryptjs";
import {randomBytes, randomUUID, createHash} from "node:crypto";
import {eq, and} from "drizzle-orm";
import {db}from "../db/client";
import {passwordResets, users} from "@goodpuppy/shared/src/db/schema";
import {LoginSchema, RegisterSchema, DeleteAccountSchema, RequestResetSchema, ConfirmResetSchema} from "@goodpuppy/shared";
import {sign, requireAuth} from "../middleware/auth";
import { groupMemberships } from "@goodpuppy/shared/src/db/schema";
import { authLimiter, userLimiter, sensitiveLimiter } from "../middleware/rateLimit";
import { sendPasswordResetEmail } from "../plugins/mailer";
const dummyHash = process.env.DUMMY_HASH;
if (!dummyHash) throw new Error("DUMMY_HASH STRING NOT SET!");

const router = Router();
const DUMMY_HASH = bcrypt.hashSync(dummyHash, 12); // generate once at startup time. running at checktime will result in running bcrypt x2, creating space for timing attack in the other way 

function userRecord(u: typeof users.$inferSelect) {
    const { id, email, name, avatar, avatarKey, lang, verified, created, updated } = u;
    return { id, email, name, avatar, avatarKey, lang, verified, created, updated };
}

router.post("/api/account/login", authLimiter, async (req, res) => {
    const parsed = LoginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({error: "invalid_request"});

    const {identity, password} = parsed.data;
    const [user] = await db.select().from(users).where(eq(users.email, identity.toLowerCase())).limit(1);

    const targetHash = user ? user.password : DUMMY_HASH; 
    const isPasswordValid = await bcrypt.compare(password, targetHash); // prevent timing attacks

    if (!user || !isPasswordValid) return res.status(401).json({error: "invalid_credentials"});

    const token = sign({id: user.id, tokenVersion:user.tokenVersion});
    res.json({token, user:userRecord(user)}); // only ever return from userRecord() as this strips password 
});

router.post("/api/account/signup", authLimiter, async (req, res) => {
    const parsed = RegisterSchema.safeParse(req.body);
    if (!parsed.success) {
        const fields: Record<string, string> = {};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;

        return res.status(400).json({error: "validation_error", fields});
    }

    const {email, password, name, avatar_key, lang} = parsed.data; // avatar key likely to become 'theme' or similar in 2.1 or 3.0
    const [existingRecord] = await db.select().from(users).where(eq(users.email, email.toLowerCase())).limit(1);
    if (existingRecord) return res.status(400).json({error: "email_in_use", fields: { email: "Email already in use"}});
    
    const hash = await bcrypt.hash(password, 12); // 12 throughout, in-line w/ legay pocketbase system
    const [user] = await db.insert(users).values({id: randomUUID(), email: email.toLowerCase(), password: hash, name, avatarKey: avatar_key, lang: "en", verified: false, tokenVersion: 0}).returning(); // currently only english available, so no point sending anything else. can be changed later if we get translators
    // user.created now defaults to PG's now()
    const token = sign({id: user.id, tokenVersion:user.tokenVersion});

    res.status(201).json({token, user: userRecord(user)}); // strip password again
});

router.post("/api/account/refresh", requireAuth, userLimiter, async (req, res) => {
    const [user] = await db.select().from(users).where(eq(users.id, req.userId!)).limit(1);
    if (!user || user.tokenVersion !== req.tokenVersion) return res.status(401).json({error: "invalid_token"}); //invalid after pw reset

    const token = sign({id: user.id, tokenVersion: user.tokenVersion});
    res.json({token, user: userRecord(user)});
});

router.delete("/api/users/me", requireAuth, sensitiveLimiter, async(req, res)=>{
    const parsed = DeleteAccountSchema.safeParse(req.body);
    if(!parsed.success) {
        const fields: Record<string, string>={};
        for (const issue of parsed.error.issues) fields[issue.path[0]?.toString() ?? "form"] = issue.message;
        return res.status(400).json({error: "validation_error", fields});
    }

    const [user] = await db.select({id: users.id, password: users.password}).from(users).where(eq(users.id, req.userId!)).limit(1);
    if (!user) return res.status(404).json({error:"usern_not_found"});
    
    const targetHash = user ? user.password : DUMMY_HASH; 
    const valid = await bcrypt.compare(parsed.data.password, targetHash);
    if(!valid) return res.status(403).json({error:"incorrect_password"});

    await db.transaction(async(tx)=>{
        await tx.update(groupMemberships).set({leftAt: new Date(), name:"Former member"}).where(eq(groupMemberships.userId, req.userId!));
        await tx.delete(users).where(eq(users.id, req.userId!));
    })
    res.status(204).send();
});

router.post("/api/account/reset-password/request", sensitiveLimiter, async (req,res)=>{
    const parsed = RequestResetSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({error:"invalid_request"});

    const [user] = await db.select({id: users.id}).from(users).where(eq(users.email, parsed.data.email)).limit(1);

    const rawToken = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + (30*60*1000)); // this needs to be up here for timing attacks technically

    if (user) {
        await db.insert(passwordResets).values({userId: user.id, tokenHash, expiresAt});
        await sendPasswordResetEmail(parsed.data.email, rawToken)
    }

    res.status(204).send()
})

router.post("/api/account/reset-password/confirm", authLimiter, async(req,res)=>{
    const parsed = ConfirmResetSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({error:"invalid_request"});
    const tokenHash = createHash("sha256").update(parsed.data.token).digest("hex");

    const [resetRow] = await db.select().from(passwordResets).where(and(eq(passwordResets.tokenHash, tokenHash), eq(passwordResets.used, false))).limit(1);

    if (!resetRow || resetRow.expiresAt < new Date()) return res.status(400).json({error:"invalid_or_expired_token"});

    const newHash = await bcrypt.hash(parsed.data.password, 12);
    await db.transaction(async (tx) => {
        await tx.update(users).set({password: newHash}).where(eq(users.id, resetRow.userId));
        await tx.update(passwordResets).set({used: true}).where(eq(passwordResets.id, resetRow.id));
    })

    res.status(204).send();
})

export default router;
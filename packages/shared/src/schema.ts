import {z} from 'zod';

//role
export const RoleSchema = z.enum(["owenr", "pet"]);
export type Role = z.infer<typeof RoleSchema>;

//user
export const UserSchema = z.object({
    id: z.string(),
    email: z.string().email(),
    name: z.string(),
    avatar_key: z.string(),
    lang: z.string(),
    verified: z.boolean(),
    created: z.string(),
    updated: z.string(),
}) // password and tokenkey not returned to client
export type User = z.infer<typeof UserSchema>;

//membership of groups
export const MemberSchema = z.object({
  id: z.string(),
  pair: z.string(),
  user: z.string(),
  role: RoleSchema,
  created: z.string(),
  updated: z.string(),
});
export type Member = z.infer<typeof MemberSchema>;

//ledger entries
export const LedgerTypeSchema = z.enum(["manual", "redeem", "refund"]); // caried over from v1 reasons 
export const LedgerEntrySchema = z.object({
  id: z.string(),
  pair: z.string(),
  amount: z.number(),
  reason: z.string().min(1),
  type: LedgerTypeSchema,
  created_by: z.string(),
  redemption: z.string().optional(),
  puppy: z.string(),
  created: z.string(),
  updated: z.string(),
});
export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;

//pairing between entries
export const PairSchema = z.object({
  id: z.string(),
  inviteCode: z.string(),
  inviteExpires: z.string(),
  status: z.string(), // can tighten to an enum later
  currency: z.string(),
  ownerLabel: z.string(),
  ownerPlural: z.string(),
  puppyLabel: z.string(),
  puppyPlural: z.string(),
  created: z.string(),
  updated: z.string(),
});
export type Pair = z.infer<typeof PairSchema>;

export const RewardSchema = z.object({
  id: z.string(),
  pair: z.string(),
  title: z.string(),
  description: z.string(),
  cost: z.number(),
  active: z.boolean(),
  created: z.string(),
  updated: z.string(),
});
export type Reward = z.infer<typeof RewardSchema>;

export const RedemptionStatusSchema = z.enum(["requested", "approved", "denied"]); // double check against data
export const RedemptionSchema = z.object({
  id: z.string(),
  pair: z.string(),
  reward: z.string(),
  rewardTitle: z.string(),
  requestedBy: z.string(),
  cost: z.number(),
  status: RedemptionStatusSchema,
  created: z.string(),
  updated: z.string(),
});
export type Redemption = z.infer<typeof RedemptionSchema>;

//user inputs, needing sanitising !!

export const LoginSchema = z.object({
  identity: z.string().trim().min(1, "email required").email("invalid email"),
  password: z.string().min(1, "password required"), // pocketbase calls it ident, its email
});


export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  passwordConfirm: z.string().min(8),
  name: z.string().min(1).max(40),
  avatar_key: z.string(),
  lang: z.string(),
}).refine((d) => d.password === d.passwordConfirm, {
  message: "passwords don't match",
  path: ["passwordConfirm"],
});

export const GivePointsSchema = z.object({
  puppy: z.string(), //string id
  amount: z.number().int(), // maybe add rules/amounts? fits better with original sticker system. ±1, ±5, ±10, ±50 etc
  reason: z.string().min(1).max(200), 
});
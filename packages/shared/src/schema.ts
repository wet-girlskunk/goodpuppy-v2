import { z } from 'zod';
import { soulkiller } from "./username/test2";

//role
export const RoleSchema = z.enum(["owner", "pet"]);
export type Role = z.infer<typeof RoleSchema>;

export const PetLabelSchema = z.enum(["puppy", "kitty", "bunny", "owner"]);
export type PetLabel = z.infer<typeof PetLabelSchema>;

//user
export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: soulkiller,
  avatar: z.string(),
  avatarKey: z.string(),
  lang: z.string(),
  verified: z.boolean(),
  created: z.string(),
  updated: z.string(),
}); // password and tokenKey never returned to client
export type User = z.infer<typeof UserSchema>;

//a household/group
export const GroupSchema = z.object({
  groupId: z.string().uuid(),
  name: z.string(),
  inviteCode: z.string(),
  currency: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Group = z.infer<typeof GroupSchema>;

export const CreateGroupSchema = z.object({
  name: z.string().min(1).max(60),
  currency: z.string(),
  role: RoleSchema,
  displayName: z.string().min(1).max(64),
  petLabel: PetLabelSchema
})
export type CreateGroup = z.infer<typeof CreateGroupSchema>;

//membership of a group
export const GroupMembershipSchema = z.object({
  membershipId: z.string().uuid(),
  userId: z.string().uuid(),
  groupId: z.string().uuid(),
  role: RoleSchema,
  petLabel: z.string(), // "puppy" | "kitty" | "bunny" | "owner" etc, purely cosmetic
  name: z.string(), // display name snapshot, avoids joining users
                    // make sure we dont use soulkiller on this 1
                    // know it can cause issues later down the line but i think we're in the clear
  joinedAt: z.string(),
  leftAt: z.string().nullable(),
});
export type GroupMembership = z.infer<typeof GroupMembershipSchema>;


//ledger entries
export const LedgerTypeSchema = z.enum(["given", "redemption"]);
export const LedgerEntrySchema = z.object({
  id: z.string().uuid(),
  groupId: z.string().uuid(),
  givenBy: z.string().uuid(),  // membershipId
  givenTo: z.string().uuid(),  // membershipId
  quant: z.string(), // signed: positive = given, negative = redeemed/adjusted
  type: LedgerTypeSchema,
  reason: z.string().min(1),
  created: z.string(),
  updated: z.string(),
  givenByName: z.string(),
  givenToName: z.string()
});
export type LedgerEntry = z.infer<typeof LedgerEntrySchema>;
export type LedgerType = z.infer<typeof LedgerTypeSchema>;

//reward definition, reusable, redeemed many times via RedemptionSchema below
export const RewardSchema = z.object({
  rewardId: z.string().uuid(),
  groupId: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  offeredBy: z.string().uuid().nullable(), // membershipId, cosmetic creator credit
  createdAt: z.string(),
});
export type Reward = z.infer<typeof RewardSchema>;

//a single instance of a reward being claimed
export const RedemptionSchema = z.object({
  id: z.string().uuid(),
  groupId: z.string().uuid(),
  rewardId: z.string().uuid(),
  redeemedBy: z.string().uuid(), // membershipId
  redeemedAt: z.string(),
});
export type Redemption = z.infer<typeof RedemptionSchema>;

//user inputs, needing sanitising !!

export const LoginSchema = z.object({
  identity: z.string().trim().min(1, "email required").email("invalid email"),
  password: z.string().min(1, "password required"),
});

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  passwordConfirm: z.string().min(8),
  name: soulkiller,
  avatar_key: z.string(),
  lang: z.string(),
}).refine((d) => d.password === d.passwordConfirm, {
  message: "passwords don't match",
  path: ["passwordConfirm"],
});

export const GivePointsSchema = z.object({
  givenTo: z.string().uuid(), // the receiving membershipId (givenTo)
  amount: z.number().int(), // maybe add rules/amounts? fits better with original sticker system. ±1, ±5, ±10, ±50 etc
  reason: z.string().min(1).max(200),
  type: LedgerTypeSchema,
  groupId: z.string().uuid(),
});

export const GroupMembershipSummarySchema = z.object({
  groupId: z.string().uuid(),
  membershipId: z.string().uuid(),
  role: RoleSchema,
  petLabel: z.string(),
  groupName: z.string(),
  displayName: z.string(),
  inviteCode: z.string(),
});
export type GroupMembershipSummary = z.infer<typeof GroupMembershipSummarySchema>;

export const JoinGroupSchema = z.object({
  // memberId: z.string().uuid(), // actually infered in backend from requireAuth
  inviteCode: z.string().min(8).max(8),
  displayName: z.string().min(1).max(28),
  petLabel: PetLabelSchema,
});

export const CreateRewardSchema = z.object({
  groupId: z.string().uuid(),
  title: z.string().min(1).max(32),
  description: z.string().max(500).default(""),
  price: z.number().positive(),
});

export const LedgerTotalSchema = z.object({
  membershipId: z.string().uuid(),
  name: z.string(),
  total: z.string(),
});
export type LedgerTotal = z.infer<typeof LedgerTotalSchema>;

export const UpdateGroupSchema = z.object({
  name:z.string().min(1).max(60)
})
export const UpdateRewardSchema = CreateRewardSchema.omit({ groupId: true }).partial();

export const RewardSummarySchema = z.object({
  rewardId: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  price: z.string(),
  offeredBy: z.string().uuid(),
  offeredByName: z.string(),
});
export type RewardSummary = z.infer<typeof RewardSummarySchema>;

export const DeleteAccountSchema = z.object({
  password :z.string(),
})

export const RequestResetSchema = z.object({
  email: z.string().email()
})

export const ConfirmResetSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
  passwordConfirm: z.string().min(8),
})

export const CreateInviteSchema = z.object({
  role: RoleSchema,
})

export const UpdateDisplayNameSchema = z.object({
  displayName: z.string().min(1).max(28),
})

export const ValidateInviteCodeSchema = z.object({
  inviteCode: z.string().min(8).max(8)
})
//db schema setup, exact copy of pgsql schema in drizzle
import { time } from "drizzle-orm/mysql-core";
import { pgTable, text, boolean, numeric, integer, uuid, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  avatar: text("avatar").notNull().default(""),
  created: timestamp("created", {withTimezone: true}).notNull().defaultNow(),
  email: text("email").notNull().default(""),
  emailVisibility: boolean("emailVisibility").notNull().default(false),
  name: text("name").notNull().default(""),
  password: text("password").notNull().default(""),
  tokenKey: text("tokenKey").notNull().default(""),
  updated: timestamp("updated", {withTimezone: true}).notNull().defaultNow(),
  verified: boolean("verified").notNull().default(false),
  lang: text("lang").notNull().default(""),
  avatarKey: text("avatar_key").notNull().default(""),
  tokenVersion: integer("tokenVersion").notNull().default(0),
  disabledAt: timestamp("disabledAt"),
});

export const groups = pgTable("groups", {
  groupId: uuid("groupId").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  currency: text("currency").notNull().default(""),
  createdAt: timestamp("createdAt", {withTimezone: true}).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", {withTimezone: true}).notNull().defaultNow(),
});

export const groupMemberships = pgTable("group_memberships", {
  membershipId: uuid("membershipId").primaryKey().defaultRandom(),
  userId: uuid("userId").notNull(),
  groupId: uuid("groupId").notNull(),
  role: text("role").notNull(),
  petLabel: text("petLabel").notNull().default("puppy"),
  name: text("name").notNull(),
  joinedAt: timestamp("joinedAt", {withTimezone: true}).notNull().defaultNow(),
  leftAt: timestamp("leftAt", {withTimezone: true}),
});

export const rewards = pgTable("rewards", {
  rewardId: uuid("rewardId").primaryKey().defaultRandom(),
  groupId: uuid("groupId").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  price: numeric("price").notNull(),
  offeredBy: uuid("offeredBy"),
  createdAt: timestamp("createdAt", {withTimezone: true}).notNull().defaultNow(),
});

export const redemptions = pgTable("redemptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  groupId: uuid("groupId").notNull(),
  rewardId: uuid("rewardId").notNull(),
  redeemedBy: uuid("redeemedBy").notNull(),
  redeemedAt: timestamp("redeemedAt", {withTimezone: true}).notNull().defaultNow(),
});

export const ledger = pgTable("ledger", {
  id: uuid("id").primaryKey().defaultRandom(),
  groupId: uuid("groupId").notNull(),
  givenBy: uuid("givenBy").notNull(),
  givenTo: uuid("givenTo").notNull(),
  quant: numeric("quant").notNull(),
  type: text("type").notNull(),
  reason: text("reason").notNull().default(""),
  created: timestamp("created", {withTimezone: true}).notNull().defaultNow(),
  updated: timestamp("updated", {withTimezone: true}).notNull().defaultNow(),
});

export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  user: text("user").notNull(),
  action: text("action").notNull(),
  reason: text("reason").notNull(),
  actionTime: timestamp("actiontime", {withTimezone:true}).notNull().defaultNow(),
  target: text("targer").notNull(),

})

export const passwordResets = pgTable("password_resets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("userId").notNull(),
  tokenHash: text("tokenHash").notNull(),
  expiresAt: timestamp("expiresAt", {withTimezone:true}).notNull(),
  used: boolean("used").notNull().default(false),
  created: timestamp("created",{withTimezone:true}).notNull().defaultNow()
})

export const groupInvites = pgTable("group_invites", {
  id: uuid("id").primaryKey().defaultRandom(),
  groupId: uuid("groupId").notNull().references(()=>groups.groupId, {onDelete:"cascade"}),
  code: text("code").notNull().unique(),
  role: text("role").notNull(),
  createdBy: uuid("createdBy").notNull(),//membershipid
  expiresAt: timestamp("expiresAt").notNull(),
  usedAt: timestamp("usedAt"),
  usedBy: uuid("usedBy"),
  revokedAt: timestamp("revokedAt"),
  created: timestamp("created").notNull().defaultNow(),
})
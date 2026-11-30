//db schema setup, exact copy of pgsql schema in drizzle
import { pgTable, text, boolean, numeric, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  avatar: text("avatar").notNull().default(""),
  created: text("created").notNull().default(""),
  email: text("email").notNull().default(""),
  emailVisibility: boolean("emailVisibility").notNull().default(false),
  name: text("name").notNull().default(""),
  password: text("password").notNull().default(""),
  tokenKey:text("tokenKey").notNull().default(""),
  updated: text("updated").notNull().default(""),
  verified: boolean("verified").notNull().default(false),
  lang: text("lang").notNull().default(""),
  avatarKey: text("avatar_key").notNull().default(""),
  tokenVersion: integer("tokenVersion").notNull().default(0),
});

export const pairs = pgTable("pairs", {
  id: text("id").primaryKey(),
  created: text("created").notNull().default(""),
  inviteCode: text("invite_code").notNull().default(""),
  status: text("status").notNull().default(""),
  updated: text("updated").notNull().default(""),
  inviteExpires: text("invite_expires").notNull().default(""),
  currency: text("currency").notNull().default(""),
  ownerLabel: text("owner_label").notNull().default(""),
  ownerPlural: text("owner_plural").notNull().default(""),
  puppyLabel: text("puppy_label").notNull().default(""),
  puppyPlural: text("puppy_plural").notNull().default(""),
});

export const members = pgTable("members", {
  id:text("id").primaryKey(),
  created: text("created").notNull().default(""),
  pair: text("pair"),
  role: text("role_in_group").notNull().default(""),
  updated: text("updated").notNull().default(""),
  user: text("user"),
});

export const rewards = pgTable("rewards", {
  id: text("id").primaryKey(),
  active: boolean("active").notNull().default(false),
  cost: numeric("cost").notNull().default("0"),
  created: text("created").notNull().default(""),
  description: text("description").notNull().default(""),
  pair: text("pair"),
  title: text("title").notNull().default(""),
  updated: text("updated").notNull().default(""),
});

export const redemptions = pgTable("redemptions", {
  id: text("id").primaryKey(),
  cost: numeric("redeem_cost").notNull().default("0"),
  created: text("created").notNull().default(""),
  pair: text("pair"),
  requestedBy: text("requested_by"),
  reward:text("reward"),
  rewardTitle: text("reward_title").notNull().default(""),
  status: text("status").notNull().default(""),
  updated: text("updated").notNull().default(""),
});

export const ledger = pgTable("ledger", {
  id: text("id").primaryKey(),
  amount: numeric("amount").notNull().default("0"),
  created: text("created").notNull().default(""),
  createdBy: text("created_by"),
  pair: text("pair"),
  reason: text("reason").notNull().default(""),
  redemption: text("redemption"),
  type: text("type").notNull().default(""),
  updated: text("updated").notNull().default(""),
  puppy: text("puppy"),
});
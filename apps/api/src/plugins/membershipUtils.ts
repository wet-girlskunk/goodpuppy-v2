import { db } from "../db/client";
import { groupMemberships } from "@goodpuppy/shared/src/db/schema";
import { eq, and, isNull } from "drizzle-orm";

export async function getMembership(groupId: string, userId: string) {
  const [membership] = await db.select({ membershipId: groupMemberships.membershipId, role: groupMemberships.role, name: groupMemberships.name }).from(groupMemberships).where(and(eq(groupMemberships.userId, userId), eq(groupMemberships.groupId, groupId), isNull(groupMemberships.leftAt))).limit(1);
  return membership; // undefined if they're not a member
}
export async function hasNoOwner(groupId: string) {
  const [owner] = await db.select({membershipId: groupMemberships.membershipId}).from(groupMemberships).where(and(eq(groupMemberships.groupId, groupId), eq(groupMemberships.role, "owner"), isNull(groupMemberships.leftAt))).limit(1);
  return !owner
}
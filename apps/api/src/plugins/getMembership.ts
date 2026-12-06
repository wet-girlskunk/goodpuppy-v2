import { db } from "../db/client";
import { groupMemberships } from "@goodpuppy/shared/src/db/schema";
import { eq, and, isNull } from "drizzle-orm";

export async function getMembership(groupId: string, userId: string) {
  const [membership] = await db.select({ membershipId: groupMemberships.membershipId, role: groupMemberships.role }).from(groupMemberships).where(and(eq(groupMemberships.userId, userId), eq(groupMemberships.groupId, groupId), isNull(groupMemberships.leftAt))).limit(1);
  return membership; // undefined if they're not a member
}
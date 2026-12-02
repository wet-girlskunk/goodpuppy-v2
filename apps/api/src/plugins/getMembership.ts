import { db } from "../db/client";
import { groupMemberships } from "../db/schema";
import { eq, and } from "drizzle-orm";

export async function getMembership(groupId: string, userId: string) {
  const [membership] = await db.select({ membershipId: groupMemberships.membershipId, role: groupMemberships.role }).from(groupMemberships).where(and(eq(groupMemberships.userId, userId), eq(groupMemberships.groupId, groupId))).limit(1);
  return membership; // undefined if they're not a member
}
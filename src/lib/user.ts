import "server-only";

import { currentUser } from "@clerk/nextjs/server";

import prisma from "@/lib/db";

/**
 * Makes sure the signed-in Clerk user has a database row (snippets reference it).
 *
 * If a row already exists for the same email under an older Clerk id (the Clerk
 * account was recreated), it is relinked to the new id. The SnipData foreign key
 * is ON UPDATE CASCADE, so that user's snippets move with it.
 */
export async function ensureUser(clerkUserId: string) {
  const exists = await prisma.user.findUnique({ where: { clerkUserId } });
  if (exists) return;

  const user = await currentUser();
  if (!user) throw new Error("Not signed in");

  const email =
    user.primaryEmailAddress?.emailAddress ??
    user.emailAddresses[0]?.emailAddress ??
    `${clerkUserId}@users.sharecode`;
  const profile = {
    name: [user.firstName, user.lastName].filter(Boolean).join(" ") || null,
    imageUrl: user.imageUrl,
  };

  await prisma.user.upsert({
    where: { email },
    update: { clerkUserId, ...profile },
    create: { clerkUserId, email, ...profile },
  });
}

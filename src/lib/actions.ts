"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import prisma from "@/lib/db";
import { languageLabels } from "@/lib/languages";
import { ensureUser } from "@/lib/user";

const snippetSchema = z.object({
  name: z.string().trim().min(1, "Give your snippet a name.").max(100),
  description: z.string().trim().max(400),
  language: z.string().refine((l) => languageLabels.includes(l as never), {
    message: "Pick a language.",
  }),
  code: z.string().min(1, "Paste some code first.").max(100_000),
});

export type SnippetInput = z.infer<typeof snippetSchema>;

export async function createSnippet(
  input: SnippetInput
): Promise<{ error: string }> {
  const { userId } = await auth();
  if (!userId) return { error: "Please sign in again." };

  const parsed = snippetSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await ensureUser(userId);
  const snippet = await prisma.snipData.create({
    data: { ...parsed.data, userId },
  });

  revalidatePath("/");
  redirect(`/view/${snippet.id}`);
}

export async function updateSnippet(
  id: string,
  input: SnippetInput
): Promise<{ error: string }> {
  const { userId } = await auth();
  if (!userId) return { error: "Please sign in again." };

  const parsed = snippetSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // updateMany with userId so nobody can edit someone else's snippet.
  const { count } = await prisma.snipData.updateMany({
    where: { id, userId },
    data: parsed.data,
  });
  if (count === 0) return { error: "You can only edit your own snippets." };

  revalidatePath("/");
  revalidatePath(`/view/${id}`);
  redirect(`/view/${id}`);
}

export async function deleteSnippet(id: string) {
  const { userId } = await auth();
  if (!userId) return;

  // deleteMany with userId so nobody can delete someone else's snippet.
  await prisma.snipData.deleteMany({ where: { id, userId } });

  revalidatePath("/");
  redirect("/");
}

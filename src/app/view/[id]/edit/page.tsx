import { auth } from "@clerk/nextjs/server";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { SnippetForm } from "@/components/snippet-form";
import { getSnippet } from "@/lib/snippets";

export const metadata = { title: "Edit snippet" };

export default async function EditSnippetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId) redirect(`/view/${id}`);

  const snippet = await getSnippet(id);
  if (!snippet || snippet.userId !== userId) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href={`/view/${snippet.id}`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to snippet
      </Link>
      <SnippetForm
        snippetId={snippet.id}
        initial={{
          name: snippet.name,
          description: snippet.description,
          language: snippet.language,
          code: snippet.code,
        }}
      />
    </div>
  );
}

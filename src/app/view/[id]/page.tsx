import { auth } from "@clerk/nextjs/server";
import { ArrowLeft, ArrowRight, Pencil } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CodeBlock } from "@/components/code-block";
import { LanguageTag } from "@/components/language-tag";
import {
  CopyCodeButton,
  CopyLinkButton,
  DeleteButton,
} from "@/components/snippet-actions";
import { Button } from "@/components/ui/button";
import { languageId } from "@/lib/languages";
import { getSnippet } from "@/lib/snippets";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const snippet = await getSnippet((await params).id);
  if (!snippet) return { title: "Snippet not found" };
  const description =
    snippet.description || `A ${snippet.language} snippet on sharecode.`;
  return {
    title: snippet.name,
    description,
    openGraph: { title: snippet.name, description },
  };
}

export default async function SnippetPage({ params }: Props) {
  const snippet = await getSnippet((await params).id);
  if (!snippet) notFound();

  const { userId } = await auth();
  const isOwner = userId === snippet.userId;
  const code = snippet.code.replace(/\s+$/, "");
  const lines = code.split("\n").length;

  return (
    <article className="mx-auto max-w-4xl">
      {isOwner && (
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Your snippets
        </Link>
      )}

      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 max-w-2xl [overflow-wrap:anywhere]">
          <h1 className="break-words text-2xl font-semibold tracking-tight sm:text-3xl">
            {snippet.name}
          </h1>
          {snippet.description && (
            <p className="mt-2 text-muted-foreground">{snippet.description}</p>
          )}
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            {snippet.user.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={snippet.user.imageUrl} alt="" className="size-5 rounded-full" />
            )}
            <span>
              {snippet.user.name ?? "Someone"} · {formatDate(snippet.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isOwner && (
            <>
              <DeleteButton id={snippet.id} />
              <Button asChild variant="outline">
                <Link href={`/view/${snippet.id}/edit`}>
                  <Pencil />
                  Edit
                </Link>
              </Button>
            </>
          )}
          <CopyLinkButton id={snippet.id} />
        </div>
      </header>

      <div className="overflow-hidden rounded-xl border">
        <div className="flex items-center justify-between gap-3 border-b bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <LanguageTag language={snippet.language} />
            <span>
              {lines} {lines === 1 ? "line" : "lines"}
            </span>
          </div>
          <CopyCodeButton code={code} />
        </div>
        <CodeBlock
          code={code}
          languageId={languageId(snippet.language)}
          className="max-h-[75vh] rounded-none border-0"
        />
      </div>

      {!userId && (
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border bg-muted/40 p-5 sm:flex-row">
          <div>
            <p className="font-medium">Keep your own snippets like this</p>
            <p className="text-sm text-muted-foreground">
              Free. Sign in with GitHub or Google and start saving.
            </p>
          </div>
          <Button asChild>
            <Link href="/sign-in">
              Get started
              <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </article>
  );
}

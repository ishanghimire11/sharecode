import { auth } from "@clerk/nextjs/server";
import { Plus } from "lucide-react";
import Link from "next/link";

import { Landing } from "@/components/landing";
import { SnippetGrid, type SnippetCard } from "@/components/snippet-grid";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import { highlight } from "@/lib/highlight";
import { languageId } from "@/lib/languages";
import { ensureUser } from "@/lib/user";
import { formatDate } from "@/lib/utils";

export default async function Home() {
  const { userId } = await auth();
  return userId ? <Dashboard userId={userId} /> : <Landing />;
}

async function Dashboard({ userId }: { userId: string }) {
  await ensureUser(userId);
  const rows = await prisma.snipData.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  const snippets: SnippetCard[] = rows.map((s) => {
    const code = s.code.replace(/\s+$/, "");
    return {
      id: s.id,
      name: s.name,
      description: s.description,
      language: s.language,
      date: formatDate(s.createdAt),
      lines: code.split("\n").length,
      previewHtml: highlight(code.split("\n").slice(0, 5).join("\n"), languageId(s.language)),
    };
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Your snippets</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {snippets.length === 0
              ? "Nothing saved yet."
              : `${snippets.length} saved. Click a card to open it, or copy its link straight from here.`}
          </p>
        </div>
      </div>

      {snippets.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-20 text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-xl border bg-muted/60 font-mono text-sm">
            {"</>"}
          </div>
          <p className="font-medium">Save your first snippet</p>
          <p className="mb-6 mt-1 max-w-xs text-sm text-muted-foreground">
            Paste some code, give it a name, and you’ll get a link you can share anywhere.
          </p>
          <Button asChild>
            <Link href="/new">
              <Plus />
              New snippet
            </Link>
          </Button>
        </div>
      ) : (
        <SnippetGrid snippets={snippets} />
      )}
    </div>
  );
}

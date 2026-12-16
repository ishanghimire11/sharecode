import { auth } from "@clerk/nextjs/server";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { SnippetForm } from "@/components/snippet-form";

export const metadata = { title: "New snippet" };

export default async function NewSnippetPage() {
  const { userId } = await auth();
  if (!userId) redirect("/");

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Your snippets
      </Link>
      <SnippetForm />
    </div>
  );
}

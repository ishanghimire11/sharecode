"use client";

import { Check, Copy, Link2, Loader2, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { deleteSnippet } from "@/lib/actions";

function useCopied() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return { copied, copy };
}

export function CopyCodeButton({ code }: { code: string }) {
  const { copied, copy } = useCopied();
  return (
    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => copy(code)}>
      {copied ? <Check className="text-emerald-500" /> : <Copy />}
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

export function CopyLinkButton({ id }: { id: string }) {
  const { copied, copy } = useCopied();
  return (
    <Button onClick={() => copy(`${window.location.origin}/view/${id}`)}>
      {copied ? <Check /> : <Link2 />}
      {copied ? "Link copied" : "Copy link"}
    </Button>
  );
}

export function DeleteButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label="Delete snippet"
        title="Delete snippet"
        className="text-muted-foreground hover:text-danger"
        onClick={() => setConfirming(true)}
      >
        <Trash2 />
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-danger/30 bg-danger/5 p-1 pl-3 text-sm">
      <span className="mr-1 text-danger">Delete forever?</span>
      <Button variant="ghost" size="sm" onClick={() => setConfirming(false)} disabled={pending}>
        Cancel
      </Button>
      <Button
        variant="danger"
        size="sm"
        disabled={pending}
        onClick={() => startTransition(() => deleteSnippet(id))}
      >
        {pending && <Loader2 className="animate-spin" />}
        Delete
      </Button>
    </div>
  );
}

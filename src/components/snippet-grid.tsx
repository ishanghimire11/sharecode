"use client";

import { Check, Link2, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { LanguageTag } from "@/components/language-tag";
import { Button } from "@/components/ui/button";

export type SnippetCard = {
  id: string;
  name: string;
  description: string;
  language: string;
  date: string;
  lines: number;
  /** First few lines, already highlighted on the server. */
  previewHtml: string;
};

function CardCopyLink({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative z-10 size-7 shrink-0 text-muted-foreground hover:text-foreground"
      aria-label="Copy share link"
      title="Copy share link"
      onClick={async () => {
        await navigator.clipboard.writeText(`${window.location.origin}/view/${id}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
    >
      {copied ? <Check className="text-emerald-500" /> : <Link2 />}
    </Button>
  );
}

export function SnippetGrid({ snippets }: { snippets: SnippetCard[] }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere to jump to search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, select");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return snippets;
    return snippets.filter((s) =>
      [s.name, s.description, s.language].some((f) => f.toLowerCase().includes(q))
    );
  }, [snippets, query]);

  return (
    <div>
      <div className="relative mb-5 max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          placeholder="Search snippets"
          aria-label="Search snippets"
          className="h-9 w-full rounded-md border bg-background pl-9 pr-9 text-base outline-none sm:text-sm placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground/20"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground">
          /
        </kbd>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed py-14 text-center text-sm text-muted-foreground">
          Nothing matches “{query}”.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <li
              key={s.id}
              className="group relative flex flex-col rounded-xl border bg-background p-3.5 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md"
            >
              <Link
                href={`/view/${s.id}`}
                className="absolute inset-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-foreground/30"
                aria-label={`Open ${s.name}`}
              />
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-medium">{s.name}</h2>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.description || "No description"}
                  </p>
                </div>
                <CardCopyLink id={s.id} />
              </div>

              <pre className="mt-3 max-h-[92px] overflow-hidden rounded-md border bg-code px-3 py-2 font-mono text-[11.5px] leading-[18px] [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
                <code dangerouslySetInnerHTML={{ __html: s.previewHtml }} />
              </pre>

              <div className="mt-auto flex items-center justify-between gap-3 pt-3 text-xs text-muted-foreground">
                <LanguageTag language={s.language} />
                <span className="shrink-0">
                  {s.lines} {s.lines === 1 ? "line" : "lines"} · {s.date}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

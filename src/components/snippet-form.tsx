"use client";

import { ChevronDown, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useTransition } from "react";

import { CodeEditor } from "@/components/code-editor";
import { Button } from "@/components/ui/button";
import { createSnippet, updateSnippet, type SnippetInput } from "@/lib/actions";
import { languageColor, languageId, languages } from "@/lib/languages";

// What a brand-new snippet starts with, so the editor never opens blank.
const starter: SnippetInput = {
  name: "",
  description: "",
  language: "JavaScript",
  code: `// The only debugging tool you'll ever need.
function fixBug(code) {
  console.log("Works on my machine.");
  return code; // ship it
}

fixBug(yourCode);`,
};

/** Creates a snippet, or edits one when `snippetId` is given. */
export function SnippetForm({
  snippetId,
  initial = starter,
}: {
  snippetId?: string;
  initial?: SnippetInput;
}) {
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [language, setLanguage] = useState<string>(initial.language);
  const [code, setCode] = useState(initial.code);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const editing = Boolean(snippetId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pending) return;
    setError(null);
    startTransition(async () => {
      // On success the action redirects to the snippet page.
      const input = { name, description, language, code };
      const result = snippetId
        ? await updateSnippet(snippetId, input)
        : await createSnippet(input);
      if (result?.error) setError(result.error);
    });
  };

  // Cmd/Ctrl + Enter saves from anywhere in the form.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const lines = code ? code.split("\n").length : 0;

  return (
    <form ref={formRef} onSubmit={submit} onKeyDown={onKeyDown}>
      <div className="space-y-1">
        <input
          className="w-full bg-transparent text-2xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/50 sm:text-3xl"
          placeholder="Untitled snippet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          aria-label="Name"
          autoFocus
        />
        <input
          className="w-full bg-transparent text-muted-foreground outline-none placeholder:text-muted-foreground/50"
          placeholder="Add a short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={400}
          aria-label="Description"
        />
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border focus-within:border-foreground/25 focus-within:shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b bg-muted/50 px-3 py-1.5">
          <label className="relative flex items-center">
            <span
              className="pointer-events-none absolute left-2.5 size-2 rounded-full ring-1 ring-inset ring-black/10"
              style={{ backgroundColor: languageColor(language) }}
            />
            <select
              className="h-7 cursor-pointer appearance-none rounded-md bg-transparent pl-7 pr-7 text-xs font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-foreground/20"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Language"
            >
              {languages.map((l) => (
                <option key={l.id} value={l.label}>
                  {l.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 size-3.5 text-muted-foreground" />
          </label>
          <span className="text-xs text-muted-foreground">
            {lines} {lines === 1 ? "line" : "lines"}
          </span>
        </div>
        <CodeEditor
          value={code}
          onChange={setCode}
          languageId={languageId(language)}
          className="h-[58vh] rounded-none border-0"
          selectAllOnFocus={!editing && code === starter.code}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
        {error && <p className="mr-auto text-sm text-danger">{error}</p>}
        <span className="hidden text-xs text-muted-foreground sm:inline">
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘</kbd>{" "}
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> to save
        </span>
        {editing && (
          <Button asChild variant="ghost">
            <Link href={`/view/${snippetId}`}>Cancel</Link>
          </Button>
        )}
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="animate-spin" />}
          {editing ? "Save changes" : "Save and get link"}
        </Button>
      </div>
    </form>
  );
}

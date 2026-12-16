"use client";

import { useRef } from "react";

import { highlight } from "@/lib/highlight";
import { cn } from "@/lib/utils";

/**
 * A textarea laid exactly over highlighted code: you type into the textarea
 * (its text is transparent) and see the colors from the layer underneath.
 */
export function CodeEditor({
  value,
  onChange,
  languageId,
  className,
  selectAllOnFocus = false,
}: {
  value: string;
  onChange: (value: string) => void;
  languageId: string;
  className?: string;
  /** Select everything on focus, so pasting replaces placeholder code. */
  selectAllOnFocus?: boolean;
}) {
  const highlightRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLPreElement>(null);
  const lineCount = value.split("\n").length;

  const syncScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const { scrollTop, scrollLeft } = e.currentTarget;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = scrollTop;
      highlightRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) gutterRef.current.scrollTop = scrollTop;
  };

  // Tab inserts two spaces instead of leaving the field.
  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Tab" || e.shiftKey) return;
    e.preventDefault();
    const el = e.currentTarget;
    const { selectionStart: start, selectionEnd: end } = el;
    onChange(value.slice(0, start) + "  " + value.slice(end));
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + 2;
    });
  };

  const shared =
    // 16px on phones: iOS zooms the page in on any smaller input.
    "py-4 font-mono text-base leading-6 sm:text-[13px] sm:leading-6 whitespace-pre [font-variant-ligatures:none]";

  return (
    <div className={cn("flex h-[55vh] min-h-72 overflow-hidden rounded-lg border bg-code", className)}>
      <pre
        ref={gutterRef}
        aria-hidden
        className={`${shared} select-none overflow-hidden border-r pl-4 pr-3 text-right text-muted-foreground/60`}
      >
        {Array.from({ length: lineCount }, (_, i) => i + 1).join("\n")}
      </pre>

      <div className="relative min-w-0 flex-1">
        <pre
          ref={highlightRef}
          aria-hidden
          className={`${shared} pointer-events-none absolute inset-0 overflow-hidden px-4`}
        >
          {/* trailing newline needs a character so the last empty line keeps its height */}
          <code dangerouslySetInnerHTML={{ __html: highlight(value, languageId) + "\n " }} />
        </pre>
        <textarea
          aria-label="Code"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={onKeyDown}
          onFocus={(e) => {
            if (!selectAllOnFocus) return;
            const el = e.currentTarget;
            requestAnimationFrame(() => el.select());
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          placeholder="Paste or type your code…"
          className={`${shared} absolute inset-0 h-full w-full resize-none overflow-auto bg-transparent px-4 text-transparent caret-foreground outline-none placeholder:text-muted-foreground`}
        />
      </div>
    </div>
  );
}

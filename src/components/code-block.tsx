import { highlight } from "@/lib/highlight";
import { cn } from "@/lib/utils";

/** Read-only, server-rendered highlighted code with line numbers. */
export function CodeBlock({
  code,
  languageId,
  className,
}: {
  code: string;
  languageId: string;
  className?: string;
}) {
  code = code.replace(/\s+$/, "");
  const lineCount = code.split("\n").length;

  return (
    <div
      className={cn(
        "flex overflow-auto rounded-lg border bg-code font-mono text-[13px] leading-6",
        className
      )}
    >
      <pre
        aria-hidden
        className="sticky left-0 select-none border-r bg-code py-4 pl-4 pr-3 text-right text-muted-foreground/60"
      >
        {Array.from({ length: lineCount }, (_, i) => i + 1).join("\n")}
      </pre>
      <pre className="flex-1 py-4 pl-4 pr-6">
        <code dangerouslySetInnerHTML={{ __html: highlight(code, languageId) }} />
      </pre>
    </div>
  );
}

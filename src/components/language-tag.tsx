import { languageColor } from "@/lib/languages";
import { cn } from "@/lib/utils";

export function LanguageTag({
  language,
  className,
}: {
  language: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
        className
      )}
    >
      <span
        className="size-2 rounded-full ring-1 ring-inset ring-black/10"
        style={{ backgroundColor: languageColor(language) }}
      />
      {language}
    </span>
  );
}

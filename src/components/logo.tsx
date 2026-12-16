import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-7 items-center justify-center rounded-md bg-primary font-mono text-[11px] font-bold tracking-tighter text-primary-foreground",
        className
      )}
      aria-hidden
    >
      {"</>"}
    </span>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-semibold tracking-tight">
      <LogoMark />
      sharecode
    </span>
  );
}

import { Github } from "lucide-react";

import { githubUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 text-sm text-muted-foreground">
        <p>sharecode<span className="hidden sm:inline"> · save it once, share it anywhere</span></p>
        <a
          href={githubUrl}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <Github className="size-4" />
          GitHub
        </a>
      </div>
    </footer>
  );
}

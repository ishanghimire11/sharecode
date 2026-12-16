import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/75 backdrop-blur-lg">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-foreground/30">
          <Logo />
        </Link>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <SignedIn>
            <Button asChild size="sm" className="ml-1">
              <Link href="/new">
                <Plus />
                <span className="hidden sm:inline">New snippet</span>
                <span className="sm:hidden">New</span>
              </Link>
            </Button>
            <div className="ml-2 flex size-8 items-center justify-center">
              <UserButton />
            </div>
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <Button size="sm" variant="ghost">
                Sign in
              </Button>
            </SignInButton>
            <SignInButton>
              <Button size="sm">Get started</Button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </header>
  );
}

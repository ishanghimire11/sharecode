import { ArrowRight, Check, Github, Link2, Lock, Palette, Zap } from "lucide-react";
import Link from "next/link";

import { CodeBlock } from "@/components/code-block";
import { LanguageTag } from "@/components/language-tag";
import { Button } from "@/components/ui/button";
import { languages } from "@/lib/languages";
import { githubUrl } from "@/lib/site";

const demo = `export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`;

const features = [
  {
    icon: Link2,
    title: "One link to share",
    body: "Every snippet gets a clean public page. Anyone with the link can read and copy it — no account needed.",
  },
  {
    icon: Palette,
    title: "Highlighting that reads well",
    body: `Line numbers and syntax colors for ${languages.length} languages, tuned for both light and dark mode.`,
  },
  {
    icon: Lock,
    title: "Only you can change it",
    body: "Sign in with GitHub or Google. Your library is yours; only you can delete your snippets.",
  },
];

const steps = [
  {
    title: "Paste your code",
    body: "Pick a language and watch it highlight as you type.",
  },
  {
    title: "Give it a name",
    body: "Add a short description so future-you knows what it does.",
  },
  { title: "Share the link", body: "Copy the link and drop it in a PR, chat or doc." },
];

export function Landing() {
  return (
    <div className="-mt-8 sm:-mt-10">
      {/* Hero */}
      <section className="relative pb-16 pt-16 text-center sm:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-[520px] bg-[radial-gradient(hsl(var(--foreground)/0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
        />
        <a
          href={githubUrl}
          className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Zap className="size-3.5" />
          Free and open source
          <ArrowRight className="size-3" />
        </a>
        <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          Your code snippets,
          <br className="hidden sm:block" /> one link away.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-balance text-muted-foreground sm:text-lg">
          Save the bits of code you keep reaching for, and share any of them with a link
          that just works.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="h-10 px-5">
            <Link href="/sign-in">
              Start saving snippets
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-10 px-5">
            <a href={githubUrl}>
              <Github />
              View on GitHub
            </a>
          </Button>
        </div>

        {/* Product preview */}
        <div className="mx-auto mt-14 max-w-3xl text-left">
          <div className="overflow-hidden rounded-xl border bg-background shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-3 border-b bg-muted/50 px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-foreground/15" />
                <span className="size-2.5 rounded-full bg-foreground/15" />
                <span className="size-2.5 rounded-full bg-foreground/15" />
              </div>
              <div className="flex-1 truncate rounded-md border bg-background px-3 py-1 text-center font-mono text-xs text-muted-foreground">
                sharecode/view/debounce
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">Debounce helper</p>
                  <p className="text-sm text-muted-foreground">
                    Waits until calls stop before running the function.
                  </p>
                </div>
                <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground">
                  <Check className="size-4" />
                  Link copied
                </span>
              </div>
              <CodeBlock code={demo} languageId="javascript" />
              <div className="mt-3">
                <LanguageTag language="JavaScript" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-4 border-t py-16 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl border p-5">
            <div className="mb-4 flex size-9 items-center justify-center rounded-lg border bg-muted/60">
              <Icon className="size-4" />
            </div>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="border-t py-16">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          From clipboard to link in seconds
        </h2>
        <ol className="mx-auto mt-10 grid max-w-4xl gap-8 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="text-center">
              <span className="mx-auto mb-3 flex size-8 items-center justify-center rounded-full border font-mono text-sm">
                {i + 1}
              </span>
              <h3 className="font-medium">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Languages + CTA */}
      <section className="mb-4 rounded-2xl border bg-muted/40 px-6 py-12 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Ready when your code is</h2>
        <div className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-x-4 gap-y-2">
          {languages.map((l) => (
            <LanguageTag key={l.id} language={l.label} />
          ))}
        </div>
        <Button asChild className="mt-8 h-10 px-5">
          <Link href="/sign-in">
            Create your first snippet
            <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}

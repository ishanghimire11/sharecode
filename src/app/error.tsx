"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <p className="text-2xl font-semibold tracking-tight">Something went wrong</p>
      <p className="mb-6 mt-2 text-muted-foreground">
        That’s on us. Try again, and if it keeps happening, refresh the page.
      </p>
      <Button variant="outline" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}

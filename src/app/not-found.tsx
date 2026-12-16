import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <p className="text-5xl font-semibold tracking-tight">404</p>
      <p className="mb-6 mt-2 text-muted-foreground">
        This snippet doesn’t exist or was deleted.
      </p>
      <Button asChild variant="outline">
        <Link href="/">Go home</Link>
      </Button>
    </div>
  );
}

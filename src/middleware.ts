import { clerkMiddleware } from "@clerk/nextjs/server";

import { clerkProxyEnabled, clerkProxyPath } from "@/lib/clerk-proxy";

export default clerkMiddleware({
  frontendApiProxy: { enabled: clerkProxyEnabled, path: clerkProxyPath },
});

export const config = {
  // Run on everything except Next.js build assets. Missing files such as /foo.png
  // must be included: they render the 404 page, whose header calls Clerk's auth().
  matcher: ["/((?!_next/static|_next/image).*)"],
};

/**
 * Live Clerk keys on a vercel.app address need Clerk's API served from our own site.
 * Clerk's default path (/__clerk) is intercepted on this Vercel project before it
 * reaches the middleware, so the secret key never gets added. Hence a custom path.
 * The same URL must be set in Clerk: Dashboard > Domains > Clerk Proxy URL.
 */
export const clerkProxyPath = "/clerk-proxy";

/** Test keys (local development) talk to Clerk directly. */
export const clerkProxyEnabled =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") ?? false;

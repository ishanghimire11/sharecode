/**
 * Live Clerk keys on a vercel.app address need Clerk's API served from our own site.
 * Clerk fixes this path for vercel.app domains (Dashboard > Domains > Clerk Proxy URL
 * is read-only), so it must stay /__clerk.
 */
export const clerkProxyPath = "/__clerk";

/** Test keys (local development) talk to Clerk directly. */
export const clerkProxyEnabled =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") ?? false;

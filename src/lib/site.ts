// Public address of the site, used for link previews (Open Graph) and absolute URLs.
// Set NEXT_PUBLIC_SITE_URL when you deploy; on Vercel the production domain is picked up automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "sharecode";
export const siteDescription =
  "Save code snippets with syntax highlighting and share them with a single link.";
export const githubUrl = "https://github.com/ishanghimire11/sharecode";

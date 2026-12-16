import "./globals.css";

import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { clerkProxyEnabled, clerkProxyPath } from "@/lib/clerk-proxy";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} · save and share code snippets`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  openGraph: { siteName, type: "website", description: siteDescription },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e10" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      proxyUrl={clerkProxyEnabled ? clerkProxyPath : undefined}
      signInUrl="/sign-in"
      signUpUrl="/sign-in"
      appearance={{
        variables: {
          colorBackground: "hsl(var(--background))",
          colorForeground: "hsl(var(--foreground))",
          colorMuted: "hsl(var(--muted))",
          colorMutedForeground: "hsl(var(--muted-foreground))",
          colorPrimary: "hsl(var(--primary))",
          colorPrimaryForeground: "hsl(var(--primary-foreground))",
          colorInput: "hsl(var(--background))",
          colorInputForeground: "hsl(var(--foreground))",
          colorNeutral: "hsl(var(--foreground))",
          colorDanger: "hsl(var(--danger))",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={`${geistSans.variable} ${geistMono.variable}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex min-h-dvh flex-col">
              <Header />
              <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
                {children}
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

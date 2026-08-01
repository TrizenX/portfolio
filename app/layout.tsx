import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile } from "@/data/profile";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const title = `${profile.name} — Senior Applied AI Engineer`;
const description = `${profile.role}. ${profile.summary}`;

// The canonical origin. portfolio.trizenx.com serves the same app, so it must
// resolve here rather than to whichever hostname happened to serve the request —
// otherwise the two are duplicates and neither is authoritative.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.trizenx.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "profile",
    url: siteUrl,
    images: [profile.portrait],
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

// Applies the saved/preferred theme before first paint to avoid a light-mode flash.
const themeInitScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} bg-bg font-sans text-fg antialiased transition-colors duration-300 selection:bg-fg selection:text-bg`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <StructuredData siteUrl={siteUrl} />
        {children}
      </body>
    </html>
  );
}

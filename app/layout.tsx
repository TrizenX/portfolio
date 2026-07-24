import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Đinh Minh Trí — Senior Applied AI Engineer",
  description:
    "Senior Applied AI Engineer | Senior Full Stack Engineer. 6+ years architecting scalable, event-driven platforms and AI-integrated enterprise systems.",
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
        {children}
      </body>
    </html>
  );
}

import ThemeToggle from "@/components/ThemeToggle";
import { navLinks, profile } from "@/data/profile";
import BrandMark from "@/components/BrandMark";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-nav backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between gap-4 px-6">
        <a href="#top" className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em]"><BrandMark />{profile.name}</a>
        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ href, label }) => (
              <a key={href} className="rounded-lg px-3 py-2 text-sm text-muted hover:bg-accent hover:text-fg" href={href}>
                {label}
              </a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

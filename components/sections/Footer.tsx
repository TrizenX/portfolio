import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.github, external: true },
  { label: "LinkedIn", href: profile.linkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, external: false },
  { label: "TrizenX", href: profile.studio, external: true },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-7">
        <p className="text-[13px] text-muted2">© 2026 {profile.name}</p>
        <div className="flex gap-5 text-[13px]">
          {links.map(({ label, href, external }) => (
            <a
              key={label}
              className="text-muted hover:text-fg"
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

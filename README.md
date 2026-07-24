# Portfolio

Personal portfolio of **Đinh Minh Trí** — Senior Applied AI Engineer / Senior Full Stack Engineer.

Built with [Next.js](https://nextjs.org) (App Router) and [Tailwind CSS v4](https://tailwindcss.com). Fully statically prerendered — no client-side data fetching, no runtime dependencies beyond React.

## Tech

- **Next.js 16** — App Router, static prerendering
- **Tailwind CSS v4** — CSS-first config, design tokens as theme variables
- **Geist** — sans + mono typefaces
- **Dark mode** — class-based, synced with system preference, no flash on load (theme applied by an inline script before first paint)

## Structure

```
app/
  layout.tsx        # metadata, fonts, theme-init script
  page.tsx          # composes the page from sections
  globals.css       # Tailwind v4 theme: light/dark tokens, keyframes, hero grid
  icon.svg          # favicon
components/
  sections/         # Nav, Hero, Experience, CaseStudies, OpenSource, Skills, Contact, Footer
  ui.tsx            # shared primitives (Section, JobRow, Bullets, Chip, ...)
  icons.tsx         # inline SVG icons
  ThemeToggle.tsx   # dark/light switch (persists to localStorage)
data/
  profile.ts        # all page content — edit this to update the site
```

All content lives in `data/profile.ts`; components are purely presentational.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run lint    # ESLint (next/core-web-vitals + next/typescript)
npm run build   # production build
```

## Deploy

Deploys as-is on [Vercel](https://vercel.com/new) — import the repo and press Deploy. Any Node host works via `npm run build && npm start`.

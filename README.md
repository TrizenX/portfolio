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
  layout.tsx        # metadata, canonical, fonts, theme-init script
  page.tsx          # composes the page from sections
  site.ts           # the canonical origin, shared by metadata/robots/sitemap
  robots.ts         # robots.txt
  sitemap.ts        # sitemap.xml
  globals.css       # Tailwind v4 theme: light/dark tokens, keyframes, hero grid
  icon.svg          # favicon
components/
  sections/         # Nav, Hero, Experience, CaseStudies, OpenSource, Skills, Contact, Footer
  StructuredData.tsx # JSON-LD identity graph (Person, WebSite, SoftwareApplication)
  ui.tsx            # shared primitives (Section, JobRow, Bullets, Chip, ...)
  icons.tsx         # inline SVG icons
  ThemeToggle.tsx   # dark/light switch (persists to localStorage)
data/
  profile.ts        # all page content — edit this to update the site
```

All content lives in `data/profile.ts`; components are purely presentational.

## Identity

`components/StructuredData.tsx` emits a JSON-LD `@graph` naming the author of
[viparse](https://viparse.trizenx.com) — without it, a search engine has only the
ASCII handle `minhtridinh` to work from, and expanding an undiacriticised Vietnamese
name is a guess. Google guessed wrong.

The `SoftwareApplication` node carries the exact `@id` that `viparse.trizenx.com`
publishes for itself, so the two sites describe one entity rather than two
lookalikes, and the `author` edge carries the identity across the join. Changing that
`@id` on either side silently breaks the link — the two must match.

`app/site.ts` holds the canonical origin. Production sets `NEXT_PUBLIC_SITE_URL`;
everything SEO-facing reads from there rather than re-deriving it.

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

Hosted on Vercel under the **trizenxs-projects** team, serving
`portfolio.trizenx.com`. The project is connected to this repo, so pushing to `main`
deploys to production and any other branch gets a preview URL.

Set `NEXT_PUBLIC_SITE_URL` to the canonical origin; without it the build falls back
to `https://portfolio.trizenx.com`. Any Node host works via `npm run build && npm start`.

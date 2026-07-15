# Covenant — Website

Marketing site and documentation for **Covenant**, a token-efficient AI agent that works
under a budget and a contract.

Built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **MDX**.

## Develop

```sh
cd WEB
npm install
npm run dev
# → http://localhost:3000
```

## Build

```sh
npm run build
npm run start
```

## Structure

```
WEB/
  src/
    app/                 # routes: / (landing), /docs, /docs/[slug]
    components/
      landing/           # hero, router, contracts, cost, surfaces, ...
      docs/              # sidebar, toc, search, callout, mdx components
      layout/            # nav, footer
      ui/                # button, card, reveal, logo, backgrounds
    content/docs/        # all documentation as .mdx
    lib/                 # utils, docs loader, docs nav config
  public/images/         # brand art (SVG placeholders shipped)
  IMAGE_PROMPTS.md       # prompts to generate real brand art
```

## Design system

- **Palette:** midnight `#0A0A0F` base, electric violet `#7C5CFF` primary, mint
  `#3FE0C5` savings accent. Tokens live in `tailwind.config.ts`.
- **Fonts:** Geist Sans + Geist Mono (bundled, no network fetch).
- **Motion:** scroll-reveal via `components/ui/Reveal.tsx`, honoring reduced-motion.

## Content

Docs are plain MDX in `src/content/docs/`. Add a file, then register its slug/title in
`src/lib/docs-nav.ts`. Frontmatter fields: `title`, `description`.

## Images

The site ships SVG placeholders and inline SVG art so it runs immediately. See
[`IMAGE_PROMPTS.md`](IMAGE_PROMPTS.md) for prompts to generate the real brand assets.

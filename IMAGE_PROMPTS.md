# Covenant — Image Generation Prompts

All images share one visual system so the site stays consistent. Generate each asset,
then drop it into `public/images/` with the filename listed. The site ships with SVG
placeholders (`mark.svg`, `og.svg`) and inline SVG art so it works before real art
exists.

## Shared style (paste into every prompt)

> Dark near-black background (#0A0A0F), electric violet primary (#7C5CFF) with soft
> indigo (#6039F5) gradients, mint accent (#3FE0C5) used sparingly for "savings/verified"
> highlights. Clean geometric tech aesthetic, subtle 40px grid, faint neon glow, high
> contrast, crisp vector-like edges, generous negative space, professional fintech +
> developer-tool tone. No anime mascot, no photographic people, no stock-photo look.
> Flat/3D-isometric hybrid, premium SaaS landing quality.

Brand motif: a **covenant seal** — two interlocking arcs/nodes bound by a ring
(a bond/agreement), one arc violet, one arc mint, with a glowing core node.

---

## 1. Brand mark / favicon — `mark.png` (and `mark.svg`)

- Aspect ratio: **1:1** (export 512x512 and 48x48).
- Prompt: "App icon for 'Covenant': a minimal covenant-seal mark — two interlocking arcs
  bound by a thin ring with a glowing central node, one arc electric violet #7C5CFF, one
  arc mint #3FE0C5, on a #0A0A0F rounded-square tile, soft neon glow, flat vector, crisp,
  centered, no text. [shared style]"

## 2. Horizontal logo — `logo-long.png`

- Aspect ratio: **~4:1** (transparent background).
- Prompt: "Horizontal wordmark logo: the Covenant seal mark on the left, then the word
  'Covenant' in a modern geometric sans, warm white #E7E8EE, subtle violet glow under the
  mark, transparent background. [shared style]"

## 3. Stacked logo — `logo-stacked.png`

- Aspect ratio: **1:1** or **4:3** (transparent background).
- Prompt: "Stacked logo: Covenant seal mark centered on top, the word 'Covenant' below in
  geometric sans warm white, and a small mint tagline 'Spend the least that still
  succeeds.' underneath, transparent background. [shared style]"

## 4. Hero visual — `hero.png`

- Aspect ratio: **3:4** portrait (used on the right side of the hero).
- Prompt: "Hero product visual: a glowing violet 'contract' core cube at center,
  surrounded by concentric budget-meter rings (one ring drawn in mint like a progress
  arc), with four small orbiting tier nodes labeled R0, R1, R2, R3. A floating mint chip
  reads '$47 saved', a floating chip reads 'Verified — tests passed'. Dark #0A0A0F,
  electric violet glow, mint accents, isometric-3D, premium. [shared style]"

## 5. Architecture diagram — `architecture.png`

- Aspect ratio: **16:10** (roughly 1024x640).
- Prompt: "Clean architecture diagram on dark #0A0A0F with a 40px grid. Top row labeled
  CLIENTS: three rounded cards 'Web UI', 'CLI', 'Channels'. Middle row labeled RUNTIME: a
  wide 'GATEWAY' panel with small chips 'Sessions', 'Approvals', 'Scheduler', 'Budgets'.
  Bottom row labeled EXECUTION: a 'Covenant Router' card with provider chips (OpenRouter,
  OpenAI, Anthropic) and a 'Tools + Sandbox' shield card. Thin violet #7C5CFF connector
  lines with small nodes flowing top to bottom, mint accent on the Budgets chip. Minimal,
  technical, labeled, no mascot. [shared style]"

## 6. Message / turn lifecycle — `lifecycle.png`

- Aspect ratio: **16:9** (roughly 1024x576).
- Prompt: "Horizontal step flow labeled MESSAGE LIFECYCLE on dark #0A0A0F grid: eight
  rounded node cards connected left to right with violet arrows — 'User', 'Channel',
  'Gateway', 'Agent', 'Router', 'Verify', 'Tools', 'Receipt' — then a curved return arrow
  labeled 'REPLY' looping back to User. Each card has a small line icon. Mint accent on
  the 'Verify' and 'Receipt' cards. Clean, technical, evenly spaced. [shared style]"

## 7. Open Graph / social — `og.png` (and `og.svg` placeholder)

- Aspect ratio: **1200x630** exactly.
- Prompt: "Social share card 1200x630, dark #0A0A0F with a soft violet glow top-right and
  faint grid. Left: Covenant seal mark + 'Covenant' wordmark, then large bold headline
  'Spend the least that still succeeds.' with 'that still succeeds.' in violet, and a
  smaller muted subtitle 'A microkernel AI agent that works under a budget and a
  contract.' Right: a small hero seal-core visual with a mint budget ring. Premium SaaS.
  [shared style]"
- After generating, update `src/app/layout.tsx` openGraph/twitter image from
  `/images/og.svg` to `/images/og.png`.

## 8. Optional spot illustrations — `spot-contract.png`, `spot-receipt.png`, `spot-dial.png`

- Aspect ratio: **1:1**.
- Contract: "a glowing contract document card with a violet seal stamp and small checkable
  clauses (goal, budget, evidence), mint check on one clause. [shared style]"
- Receipt: "a minimal receipt slip with line items and a mint 'PASSED' badge and a
  '$0.08' total. [shared style]"
- Dial: "a circular budget gauge, violet track with a mint fill at ~30%, center label
  '$0.08 / $0.25'. [shared style]"

---

## Where each image is used

| File | Location in site |
| --- | --- |
| `mark.svg` / `mark.png` | Nav logo, favicon (`src/components/ui/Logo.tsx`, `layout.tsx`) |
| `logo-long.png` | Optional nav / footer wordmark |
| `logo-stacked.png` | Optional docs header / marketing |
| `hero.png` | Landing hero right column (replace `HeroVisual.tsx` if desired) |
| `architecture.svg` / `architecture.png` | Landing "Surfaces" section (below CLI/Web UI cards) |
| `lifecycle.svg` / `lifecycle.png` | Landing "Turn flow" section (full-width lifecycle diagram) |
| `og.svg` / `og.png` | Social share metadata |
| `spot-*.png` | Optional accents in Contracts / Cost sections |

To swap the inline SVG hero for a generated image, replace the placeholder block in
`src/components/landing/HeroVisual.tsx` with `next/image` pointing at `/images/hero.png`.

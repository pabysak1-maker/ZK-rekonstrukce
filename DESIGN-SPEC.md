# DESIGN-SPEC — KZ Rekonstrukce (redesign)

Single source of truth for every section. Do not invent anything outside this file.

## Hard rules

- **Do not change content.** No new claims, no new sections, no invented numbers, quotes,
  testimonials, prices, dates or names. Text comes only from the existing components/data files.
- **Do not touch:** `src/index.css`, `src/App.tsx`, `public/logo.svg`, `src/data/*`,
  `src/components/SectionHeading.tsx`, `src/components/Navbar.tsx`, `src/components/Hero.tsx`,
  `src/lib/*`, `src/components/ui/*`, `package.json`, `index.html`.
- **Do not run** `npm install`, `npm run dev` or `npm run build` (the lead runs those).
  Type-check your own files with `npx tsc -b` from the project root if you want.
- **Keep behaviour:** the service modal trigger, the reference lightbox trigger, form field
  names/placeholders/labels, scroll targets (`#sluzby`, `#postup`, `#reference`, `#kontakt`).
- Stack is fixed: Vite + React + TS + Tailwind v4 + Framer Motion + lucide-react.

## Palette (Tailwind tokens — already defined in `src/index.css`)

Base is white / light grey / graphite. Earthy brand colours are **accent only**.

| token | hex | use |
|---|---|---|
| `paper` | #FFFFFF | primary ground |
| `paper-2` | #F4F4F2 | alternating light-grey band |
| `paper-3` | #ECEAE5 | rare third surface |
| `line` | #E3E3DF | hairline borders |
| `line-strong` | #CBCBC6 | stronger divider |
| `graphite` | #343E3E | dark ground, primary text (from the logo) |
| `graphite-2` | #2B3434 | hover on graphite |
| `graphite-deep` | #1F2626 | footer, photo overlays |
| `ink` | #343E3E | body text |
| `ink-muted` | #6B7373 | secondary text |
| `ink-light` | #9AA0A0 | tertiary / numbers |
| `terra` | #C4602A | **accent only** — marks, arrows, one highlight |
| `terra-dark` | #9A4A20 | accent hover |
| `terra-soft` | #F0D5C4 | accent on dark grounds |
| `forest` | #3A5240 | rare second accent |

Utility examples: `bg-paper`, `bg-paper-2`, `text-graphite`, `text-ink-muted`, `border-line`,
`text-terra`, `bg-graphite-deep`. Opacity modifiers work (`bg-paper/95`, `text-white/70`).

**Never** use the old `#FAF7F2`, `#1E1A16`, `#5A5046`, `#C4B89A`, `#8B3F18`, `#D4E5D8`,
`#FFFDF9`, `#E8E0D2`, `#F0D5C4` as literal hex — they are gone. Use tokens only.

## Typography

Font is **Barlow** (already loaded: 300/400/500/700/900). Big headings are **Light 300**,
UPPERCASE. Body is 300–400, sentence case, never uppercase.

Helpers already in `index.css` — use them, don't re-invent:

- `.wrap` — the one content width (max 1400px, `px-6 md:px-10`). **Every** block sits in it.
- `.display` — `font-light uppercase leading-[0.95] tracking-[-0.02em]` for giant headings.
- `.eyebrow` — `text-[11px] font-medium uppercase tracking-[0.22em]` small labels.
- `.rule` — hairline `h-px w-full bg-line`.
- `.arrow-mark` — the `↗` / `→` icon that shifts 3px on `.group:hover`.
- `.btn-solid`, `.btn-ghost` — the only two button styles on light ground.
- `.btn-solid-invert`, `.btn-ghost-invert` — the same two on dark ground / photos.
- `.field` — underline form input on a white card.

Heading scale: section h2 = `display text-[clamp(2rem,5.5vw,4.5rem)]` (via `SectionHeading`).
Card/row h3 = `text-lg md:text-xl font-normal` (NOT black/900). Body = `text-[15px] leading-relaxed
text-ink-muted`. Small caps meta = `.eyebrow`.

## Section heading component

```tsx
import SectionHeading from '@/components/SectionHeading'

<SectionHeading eyebrow="Naše služby" title="Kompletní řešení stavebních prací" align="left" />
```

`align` alternates across the page: Služby `left`, Postup `right`, Reference `left`,
Kontakt `left` (it sits next to a card). `tone="dark"` only on graphite/photo grounds.

## Rhythm and whitespace

- One section = generous air: `py-24 md:py-40` (contact/footer may be `py-24 md:py-32`).
- Sections alternate ground: white → light grey → white → photo → graphite footer.
- Every section opens with a hairline: `<div className="wrap"><div className="rule mb-10" /></div>`
  or the heading block sits under a `border-t border-line pt-8`.
- Grid gutters: `gap-x-8 gap-y-14` (generous). Never cramped.
- Mobile: one column at 390. Buttons full width on mobile where it reads as the main action.

## Motion (Framer Motion) — subtle only

- Sections: `initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}`.
- Staggered grids: parent `staggerChildren: 0.07`.
- **Never**: scroll-linked motion, parallax, tilt, carousels, timed tabs, fade-in on every card
  with a long delay, anything moving longer than 5s.
- Hover (CSS, not JS): card lifts 2px, photo zooms 1.03 inside a fixed frame, arrow shifts,
  underline draws. Underline/lift only — no colour floods.

## Accessibility (required)

- Exactly one `h1` on the page (it lives in `Hero`). Every section starts with `h2`.
- Every image needs a real `alt`. Decorative lines/dots get `aria-hidden`.
- Every control (button, link, icon button) is ≥ 44px tall on mobile, has a visible label or
  `aria-label`, and a visible focus ring.
- Form inputs: visible `<Label>` bound with `htmlFor`/`id`, `required` where it already was.
- Photos: keep `object-cover` inside a frame with `overflow-hidden` so nothing stretches.

## Files and owners

| file | owner |
|---|---|
| `src/components/Services.tsx`, `src/components/ServiceModal.tsx` | worker A |
| `src/components/References.tsx`, `src/components/ReferenceLightbox.tsx` | worker B |
| `src/components/Process.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx` | worker C |
| `src/components/Marquee.tsx` | lead |

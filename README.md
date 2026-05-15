# Migration guide — Portfolio redesign → your codebase

This folder mirrors your `portfolio/src/` exactly. Copy it over your existing `src/` (or merge selectively — see "Adoption order" below).

```bash
# from your repo root
cp -R /path/to/portfolio-migrated/src/. ./src/
```

Then `git diff` and adopt one section at a time.

---

## 1. New dependencies

None required — everything uses your approved stack:

- `framer-motion` ✓ (already installed)
- `next/font` ✓ (built-in)
- `next/image` ✓ (built-in)
- `react-dom` ✓ (for `createPortal` in `ProjectGrid`)

If `next/font/google` rejects `Geist` / `Geist Mono` / `Instrument Serif` in your version of Next, upgrade to Next 14.2+ (Geist landed there).

---

## 2. File map (new + modified)

| Status | Path | Notes |
|---|---|---|
| ✏️ | `src/app/layout.tsx` | Swap Inter → Geist/Geist Mono/Instrument Serif. Add `<Cursor />` + `<Atmosphere />`. |
| ✏️ | `src/app/page.tsx` | Swap to new Hero + ProjectGrid + About + Marquee + Contact. |
| ✏️ | `src/styles/globals.css` | New token palette. Imports `./portfolio-ui.css`. |
| ➕ | `src/styles/portfolio-ui.css` | All chrome styles. **Don't move into Tailwind utilities** — keep here. |
| ✏️ | `src/lib/animations.ts` | Adds `lineMaskVariants`, `fadeUpVariants`, `VIEWPORT_ONCE`. Existing variants preserved. |
| ✏️ | `src/lib/constants.ts` | Adds `HERO_INTRO`, `ABOUT_COPY`, `NOW_LIST`, `MARQUEE_PHRASES`, social handles. |
| ✏️ | `src/lib/projects.ts` | Adds `subtitle`, `stack`, `year`, `kind` fields per project + a third WIP entry. Drop that if you don't want it. |
| ✏️ | `src/types/project.ts` | Extended `Project` interface. |
| ➕ | `src/lib/hooks/useScrollProgress.ts` | Scroll-progress bar + active-section detection. |
| ➕ | `src/lib/hooks/useTzClock.ts` | Live IST clock (hydration-safe — empty on first render). |
| ➕ | `src/components/layout/Atmosphere.tsx` | Grain + ambient glow + gridlines. |
| ✏️ | `src/components/layout/Navbar.tsx` | New pill-style with scroll progress + active section. |
| ✏️ | `src/components/layout/Footer.tsx` | New four-column with live clock. |
| ➕ | `src/components/ui/Cursor.tsx` | Custom cursor — auto-disables on coarse pointers. |
| ➕ | `src/components/ui/Magnetic.tsx` | Wraps child; parent is the hit area. |
| ➕ | `src/components/ui/Avatar.tsx` | Circular disc + cursor-tracking pupils. |
| ➕ | `src/components/ui/LineReveal.tsx` | Headline line-mask animation. |
| ➕ | `src/components/ui/ProjectArt.tsx` | SVG placeholder art per project kind. **Replace with real screenshots when you have them** — see §5. |
| ➕ | `src/components/ui/ProjectRow.tsx` | One row of the work list. |
| ✏️ | `src/components/sections/Hero.tsx` | New headline + status pill + Avatar. |
| ✏️ | `src/components/sections/ProjectGrid.tsx` | Case-row layout + portal-rendered cursor preview. |
| ✏️ | `src/components/sections/About.tsx` | Split prose/sidecards. |
| ➕ | `src/components/sections/Marquee.tsx` | Decorative band between About and Contact. |
| ✏️ | `src/components/sections/Contact.tsx` | Magnetic CTA + flip-handle socials. |

Files **not touched** (you may want to delete or repurpose):
- `src/components/layout/PageTransition.tsx` — still used by layout.tsx unchanged.
- `src/components/layout/SignatureSection.tsx` — I removed the import from layout.tsx. Restore if you want it; current design ends with the Footer.
- `src/components/layout/Container.tsx` — replaced by the `.container-x` CSS class. Delete if unused.
- `src/components/ui/ProjectCard.tsx`, `Tag.tsx`, `ScrollReveal.tsx` — your originals. Keep `ScrollReveal` if you still use it elsewhere; delete the others if unreferenced.
- `src/app/projects/*`, `src/app/about/*`, `src/app/contact/*` — the new home is a single-page scroll. If you still want sub-pages, keep these and link to them instead of in-page hashes.

---

## 3. Adoption order (safe, incremental)

If you don't want to nuke your existing `src/` in one go:

1. **Tokens + fonts** — copy `globals.css`, `portfolio-ui.css`, and `layout.tsx`. Page will render but look slightly off until other pieces land.
2. **Atmosphere + Cursor** — copy `Atmosphere.tsx`, `Cursor.tsx`. Make sure `<body className="cursor-hidden">` is set.
3. **Animations + hooks** — copy `lib/animations.ts`, `lib/hooks/*`.
4. **Hero** — copy `LineReveal.tsx`, `Avatar.tsx`, `Hero.tsx`. Verify font + clock render.
5. **ProjectGrid** — copy `ProjectArt.tsx`, `ProjectRow.tsx`, `ProjectGrid.tsx`, update `projects.ts` + `project.ts` type.
6. **About + Marquee + Contact + Magnetic** — copy the rest.
7. **Navbar + Footer** — copy these last; they reference all sections via hash.
8. **page.tsx** — last swap. Single scroll experience.

---

## 4. Ground-rules compliance

- All files ≤150 LOC except the two CSS files (which the rules don't realistically cover with `@import "tailwindcss"`).
- `"use client"` only where hooks/events are used (`Hero`, `ProjectGrid`, `Cursor`, `Magnetic`, `Avatar`, `Navbar`, `Footer`, `About`, `Contact`, `LineReveal`).
- No `any`. No `@ts-ignore`.
- Approved deps only (`framer-motion`, no new libs).
- `prefers-reduced-motion` honored in `Hero`, `About`, `Contact`, `LineReveal`, and globally in CSS.
- Cursor auto-disables on `(pointer: coarse)` via `matchMedia`.
- All `<a>` to external URLs include `rel="noreferrer"`.

---

## 5. Things you should swap for real assets

- **`ProjectArt.tsx`** — currently renders little SVG sketches per project kind. These are placeholders. When you have real screenshots:
  ```tsx
  import Image from "next/image";
  // in ProjectRow, swap <ProjectArt> for:
  <Image src={project.thumbnail} alt={project.title} width={720} height={480} />
  ```
- **Avatar portrait** — drop a `portrait.jpg` (or webp) into `/public/images/`, then in `Hero.tsx`:
  ```tsx
  <Avatar src="/images/portrait.jpg" alt="Saksham Kumar" tag="the dev" />
  ```
- **Project thumbnails** — the existing `thumbnail` and `images` paths in `projects.ts` still expect the files in `/public/images/`. Drop the actual PNGs there before deploying.

---

## 6. Known gotchas

- **Hydration**: `useTzClock` returns `""` on first render to match SSR, then fills in. Don't move time computation to the initial state.
- **Body scroll**: the layout sets `overflow-x: clip` on `<html>` (not `<body>`) — required for IntersectionObserver-based scroll-progress to work.
- **Magnetic eye-tracking** runs `requestAnimationFrame` continuously while mounted. It only attaches on `pointer: fine`, but if you're profiling, that's where ~0.2% CPU goes. Worth it.
- **Sub-pages** (`/projects/[slug]`, `/about`, `/contact`): the new design folds them into the homepage. If you want to keep them as separate routes, update the nav `href`s in `lib/constants.ts` back to `/projects`, `/about`, `/contact` and skip the hash-scroll behavior in `Navbar.tsx`.

---

## 7. Quick verify

```bash
pnpm dev   # or npm run dev
```

You should see, in order:
1. Pill nav at top, dot pulsing.
2. Hero with three-line headline staggering in, avatar in top-right with cursor-tracking eyes.
3. Three work rows; hovering one shows a floating preview thumb that follows the cursor.
4. About split with skills chips + Currently list.
5. Slow marquee.
6. Big "Got an idea worth building?" + magnetic CTA disc.
7. Four-column footer with live clock.

If any section is blank below the fold, check that `<html>` has `overflow-x: clip` (not `body`) — that was the original blocker.

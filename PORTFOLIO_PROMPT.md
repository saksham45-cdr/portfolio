# Portfolio Website — Cursor AI Development Prompt

## 1. Project Identity

**Project:** Modern developer portfolio website
**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
**Aesthetic:** Minimal, premium, cinematic — inspired by UI motion showcase reels
**Core Principle:** Every pixel earns its place. Nothing decorative without purpose.

---

## 2. Design Philosophy

This is NOT a typical developer portfolio. It is a **visual product** — a curated experience that tells a story through interface design itself.

**Design Pillars:**
- **Restraint over decoration** — whitespace is a design element, not wasted space
- **Motion as narrative** — animations guide the eye and reveal content with intent
- **Typographic hierarchy** — type does the heavy lifting; icons and graphics are secondary
- **Depth through subtlety** — soft shadows, layered z-planes, and opacity shifts create dimension without visual noise

**Visual References (mental model):**
- Apple product pages (scroll-driven reveals, large type, focused content)
- Stripe's marketing site (clean grids, smooth transitions, developer credibility)
- Linear's landing page (dark mode elegance, motion choreography)
- Awwwards-winning portfolios (editorial layouts, asymmetric grids, bold whitespace)

---

## 3. Site Architecture

```
/                     → Hero + Introduction
/projects             → Project showcase grid/list
/projects/[slug]      → Individual project deep-dive
/about                → Background, skills, philosophy
/contact              → Contact form or CTA section
```

### 3.1 Page Breakdown

#### Hero Section (Landing)
- Full-viewport height
- Single headline: name + one-line identity statement
- Subtle ambient animation (gradient shift, grain overlay, or floating element)
- Scroll indicator (minimal, animated)
- No navbar initially — it fades in on scroll past hero

#### Projects Section
- Grid layout: 2-column on desktop, 1-column on mobile
- Each card: project thumbnail (16:9 or 4:3), title, one-line description, tech tags
- Hover state: thumbnail scales subtly (1.02–1.05x), overlay fades in with "View Project" CTA
- Cards stagger-animate into view on scroll (intersection observer)

#### Project Detail Page (`/projects/[slug]`)
- Hero image or video (full-width, parallax optional)
- Structured sections: Overview → Problem → Solution → Tech Stack → Results/Outcome
- Inline media: screenshots, short videos, or embedded demos
- "Next Project" navigation at bottom with preview card
- Smooth page transition (fade + slide)

#### About Page
- Split layout: photo/visual on one side, text on the other
- Short bio (3–4 sentences max, no walls of text)
- Skills displayed as minimal tags or a compact visual — NOT progress bars
- Timeline optional: education/experience as a clean vertical line with milestones

#### Contact Section
- Can be a dedicated page or a persistent section/footer
- Simple form: name, email, message — nothing more
- Social links as icon row (GitHub, LinkedIn, Twitter/X, email)
- Optional: animated "Let's work together" CTA with hover effect

---

## 4. Animation System

All motion must feel **intentional, smooth, and coordinated**. Never random.

### 4.1 Global Animation Tokens

| Token             | Value         | Use Case                           |
|-------------------|---------------|-------------------------------------|
| `duration-fast`   | 200ms         | Hover states, micro-interactions    |
| `duration-base`   | 350ms         | Element transitions, fades          |
| `duration-slow`   | 500ms         | Page transitions, hero reveals      |
| `duration-scroll` | 600–800ms     | Scroll-triggered reveals            |
| `ease-default`    | ease-out      | Most transitions                    |
| `ease-smooth`     | cubic-bezier(0.25, 0.1, 0.25, 1) | Premium feel       |

### 4.2 Animation Patterns

**Entry animations (scroll-triggered):**
- Fade up: `opacity 0→1` + `translateY 20px→0` over `duration-scroll`
- Stagger children by 80–120ms delay each
- Trigger at `threshold: 0.2` (element 20% visible)

**Hover animations:**
- Scale: `1 → 1.03` on cards
- Opacity overlays: `0 → 0.8` on thumbnails
- Underline slide-in on text links
- All hover transitions use `duration-fast`

**Page transitions:**
- Exit: fade out (200ms) + slight translateY downward
- Enter: fade in (350ms) + translateY upward from 15px
- Use Framer Motion `AnimatePresence` with layout animations

**Scroll-driven effects (use sparingly):**
- Parallax on hero image: 0.3x scroll speed differential
- Navbar background opacity: transparent → solid on scroll
- Progress bar (optional, thin line at top of viewport)

### 4.3 Animation Rules

- NEVER animate more than 3 properties simultaneously on one element
- NEVER use animation duration above 800ms (feels sluggish)
- NEVER use bounce or elastic easing (breaks premium feel)
- ALWAYS use `will-change` or `transform` for GPU-composited animations
- ALWAYS respect `prefers-reduced-motion` — disable non-essential animations

---

## 5. Typography System

**Font Strategy: Two fonts maximum.**

| Role     | Recommendation Style              | Weight Range |
|----------|-----------------------------------|--------------|
| Display  | Geometric sans or modern serif    | 500–700      |
| Body     | Clean humanist sans-serif         | 400–500      |

**Type Scale (desktop):**
- Hero headline: 64–80px / tight leading (0.95–1.0)
- Section title: 40–48px
- Card title: 24–28px
- Body text: 16–18px / 1.6 line-height
- Caption/meta: 13–14px / uppercase tracking 0.05em

**Rules:**
- Maximum 4 font sizes per page (enforce visual rhythm)
- Use font-weight contrast over font-size contrast where possible
- Letter-spacing: tighter on large type, looser on small caps/meta

---

## 6. Color System

**Mode:** Dark-first design, with optional light mode toggle.

Define as CSS custom properties on `:root` and `[data-theme="light"]`:

| Token             | Dark Mode           | Light Mode          |
|-------------------|---------------------|---------------------|
| `--bg-primary`    | #0A0A0A             | #FAFAFA             |
| `--bg-secondary`  | #141414             | #F0F0F0             |
| `--text-primary`  | #E8E8E8             | #1A1A1A             |
| `--text-secondary`| #888888             | #666666             |
| `--accent`        | Project-dependent   | Project-dependent   |
| `--border`        | #222222             | #E0E0E0             |

**Rules:**
- Accent color used ONLY for CTAs, active states, and key highlights
- No more than one accent color site-wide (consistency over novelty)
- Background never pure white (#FFFFFF) or pure black (#000000) — always slightly offset

---

## 7. Component Architecture

```
src/
├── app/
│   ├── layout.tsx              → Root layout (fonts, metadata, theme provider)
│   ├── page.tsx                → Home (hero + featured projects)
│   ├── projects/
│   │   ├── page.tsx            → Project listing
│   │   └── [slug]/page.tsx     → Project detail
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Tag.tsx
│   │   └── ScrollReveal.tsx    → Reusable scroll-triggered animation wrapper
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ProjectGrid.tsx
│   │   ├── AboutSplit.tsx
│   │   └── ContactForm.tsx
│   └── project/
│       ├── ProjectHero.tsx
│       ├── ProjectContent.tsx
│       └── NextProject.tsx
├── lib/
│   ├── projects.ts             → Project data (static array or MDX)
│   ├── animations.ts           → Shared Framer Motion variants
│   └── utils.ts                → cn() helper, formatters
├── styles/
│   └── globals.css             → CSS variables, base resets, font imports
└── types/
    └── project.ts              → TypeScript interfaces
```

**Key Principles:**
- Every component in `ui/` must be stateless and reusable
- Animation variants live in `lib/animations.ts` — never inline complex variants
- Project data is a typed array in `lib/projects.ts` initially; MDX migration later if needed
- No component file exceeds 150 lines — split if it does

---

## 8. Data Model

```typescript
interface Project {
  slug: string;
  title: string;
  description: string;          // 1-2 sentences
  longDescription: string;      // 2-3 paragraphs for detail page
  thumbnail: string;            // path to image
  images: string[];             // gallery for detail page
  tags: string[];               // tech stack tags
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  order: number;                // display priority
}
```

---

## 9. Development Sequence

Follow this order strictly. Do NOT skip ahead.

| Phase | Task                                    | Depends On |
|-------|-----------------------------------------|------------|
| 1     | Initialize Next.js + Tailwind + TypeScript config | — |
| 2     | Set up globals.css (variables, fonts, resets) | Phase 1 |
| 3     | Build root layout (font loading, metadata, structure) | Phase 2 |
| 4     | Build Navbar (scroll-aware, responsive) | Phase 3 |
| 5     | Build Hero section | Phase 3 |
| 6     | Build ScrollReveal wrapper component | Phase 3 |
| 7     | Define project data model + sample data (3 projects) | Phase 1 |
| 8     | Build ProjectCard component | Phase 6, 7 |
| 9     | Build ProjectGrid + home page assembly | Phase 8 |
| 10    | Build Project Detail page (dynamic route) | Phase 7 |
| 11    | Build About page | Phase 6 |
| 12    | Build Contact section/page | Phase 6 |
| 13    | Build Footer | Phase 3 |
| 14    | Add page transitions (AnimatePresence) | Phase 10 |
| 15    | Responsive audit + polish pass | All |
| 16    | Performance audit (Lighthouse, bundle size) | Phase 15 |
| 17    | Deploy to Vercel | Phase 16 |

---

## 10. Responsive Breakpoints

| Breakpoint | Tailwind  | Behavior                              |
|------------|-----------|---------------------------------------|
| Mobile     | default   | Single column, stacked layout         |
| Tablet     | `md:`     | 2-column grid where applicable        |
| Desktop    | `lg:`     | Full layout, max-width container      |
| Wide       | `xl:`     | Capped content width (1200–1400px)    |

**Rules:**
- Design mobile-first, enhance upward
- Hero headline scales: 36px (mobile) → 48px (tablet) → 72px (desktop)
- Navigation collapses to hamburger below `md:`
- Touch targets minimum 44x44px on mobile
- No horizontal scroll at any breakpoint — test explicitly

---

## 11. Performance Budget

| Metric              | Target        |
|---------------------|---------------|
| Lighthouse Performance | ≥ 90       |
| First Contentful Paint | < 1.5s     |
| Largest Contentful Paint | < 2.5s   |
| Total bundle (JS)   | < 150KB gzip  |
| Image format         | WebP or AVIF  |
| Font loading         | `font-display: swap` + preload |

---

## 12. Content Guidelines

- Headlines: 3–7 words. Punchy. No filler.
- Descriptions: 1–2 sentences max per card.
- Project detail: structured sections, not essay paragraphs.
- No "Lorem ipsum" — use realistic placeholder content that matches tone.
- Tone: confident, concise, slightly editorial. Not casual, not corporate.

# .cursorrules — Portfolio Website Ground Rules

> These rules are NON-NEGOTIABLE. Follow every rule on every generation.
> If a rule conflicts with a user request, flag the conflict — do not silently violate.

---

## 1. CODE QUALITY

### 1.1 Structure
- Write TypeScript exclusively. No `any` types. No `@ts-ignore`.
- One component per file. File name matches the default export exactly.
- No file exceeds 150 lines of code. If it does, extract subcomponents or utility functions.
- Colocate related files: component, its types, and its animations in the same directory.

### 1.2 Modularity
- Every UI element that appears more than once MUST be a reusable component in `components/ui/`.
- Shared animation variants live in `lib/animations.ts`. Never define complex motion configs inline.
- Utility functions (classname merging, date formatting, string helpers) go in `lib/utils.ts`.
- Constants (site metadata, nav links, social URLs) go in `lib/constants.ts`. No magic strings in components.

### 1.3 Naming
- Components: PascalCase (`ProjectCard.tsx`)
- Utilities/hooks: camelCase (`useScrollProgress.ts`)
- CSS variables: kebab-case (`--bg-primary`)
- Files reflect purpose: `ScrollReveal.tsx`, not `Wrapper.tsx` or `Component1.tsx`

### 1.4 Cleanliness
- No dead code. No commented-out blocks. No TODO comments without a linked task.
- No console.log statements in committed code.
- Imports sorted: React/Next → external libraries → internal modules → types → styles.
- Destructure props at the function signature level, not inside the body.

---

## 2. UI / UX RULES

### 2.1 Design Integrity
- Minimal design ONLY. If a visual element does not serve navigation, content, or interaction — remove it.
- No decorative borders, dividers, or ornamental shapes unless explicitly specified.
- No gradients that span more than 2 colors. No rainbow effects. No neon glows.
- No stock illustrations, 3D renders, or emoji as design elements.

### 2.2 Visual Hierarchy
- Every page has exactly ONE primary focal point (headline, hero image, or featured content).
- Secondary content recedes through reduced size, muted color, or increased spacing — never through competing visual weight.
- Maximum 3 levels of typographic hierarchy per section (heading, subheading, body). Not more.

### 2.3 Spacing
- Use Tailwind's spacing scale exclusively: `4, 6, 8, 12, 16, 20, 24, 32` (in Tailwind units).
- Maintain consistent vertical rhythm. Section padding: `py-20` to `py-32`. Card gaps: `gap-6` to `gap-8`.
- Inner padding of cards/containers: `p-6` on mobile, `p-8` on desktop.
- NEVER use arbitrary pixel values in Tailwind (`p-[13px]`) unless matching an external design spec.

### 2.4 Accessibility
- All images have descriptive `alt` text (not "image" or "photo").
- Color contrast ratio minimum 4.5:1 for body text, 3:1 for large text.
- Interactive elements must have visible focus states (outline or ring, not just color change).
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` — not div soup.

---

## 3. ANIMATION RULES

### 3.1 Permitted Animations
- Fade in/out (opacity)
- Translate (vertical/horizontal slide)
- Scale (maximum 1.05x on hover, 1.0x resting)
- Background/color transitions on interactive states

### 3.2 Forbidden Animations
- NO bounce, elastic, or spring easing with visible overshoot
- NO rotation animations (except loading spinners)
- NO 3D transforms (rotateX, rotateY, perspective flips)
- NO particle effects, confetti, or generative visual noise
- NO text typing/typewriter effects
- NO animations that block content visibility for more than 500ms

### 3.3 Timing Constraints
- Hover transitions: 150–250ms
- Scroll reveals: 400–700ms
- Page transitions: 200–500ms
- Stagger delay between siblings: 60–120ms
- TOTAL animation sequence for any view: must complete within 1.5 seconds of trigger

### 3.4 Technical Constraints
- Animate ONLY `transform` and `opacity` for 60fps performance. Exception: `background-color` on hover.
- Add `will-change: transform` only to elements that animate frequently (not as a blanket rule).
- Wrap all motion in `prefers-reduced-motion` media query. Reduced motion = instant state, no transition.
- Use Framer Motion for component-level animation. Use CSS transitions for hover/focus states.
- No animation library beyond Framer Motion. No GSAP, no Anime.js, no Lottie.

---

## 4. TECHNICAL RULES

### 4.1 Stack (Non-Negotiable)
- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript (strict mode enabled in `tsconfig.json`)
- **Styling:** Tailwind CSS. No CSS modules. No styled-components. No Sass.
- **Animation:** Framer Motion (only motion library allowed)
- **Deployment target:** Vercel

### 4.2 Dependencies
- APPROVED libraries: `framer-motion`, `clsx` or `tailwind-merge`, `lucide-react` (icons only)
- All other dependencies require explicit user approval before installation.
- No component libraries (no shadcn, no Chakra, no MUI, no Radix unless specifically requested).
- No analytics, tracking, or third-party scripts unless explicitly requested.

### 4.3 Next.js Conventions
- Use Server Components by default. Add `"use client"` ONLY when the component uses hooks, event handlers, or browser APIs.
- Static generation (`generateStaticParams`) for all project detail pages.
- Use `next/image` for all images. Never use raw `<img>` tags.
- Use `next/font` for font loading. Never use `<link>` to Google Fonts CDN.
- Metadata defined via `export const metadata` in each page, not in `<Head>`.

### 4.4 Performance
- No `useEffect` for data that can be fetched at build time or server-side.
- Lazy load below-fold sections with `dynamic(() => import(...), { ssr: false })` where appropriate.
- Images: specify `width`, `height`, and `sizes` prop. Use `priority` on hero/LCP images only.
- Bundle analysis: if total client JS exceeds 150KB gzipped, investigate and reduce.

### 4.5 File Organization
- Follow the component architecture defined in the main prompt exactly.
- Do not create directories that are not in the defined structure without user approval.
- Do not rename existing files or restructure folders unless specifically instructed.

---

## 5. BEHAVIOR RULES (AI AGENT CONDUCT)

### 5.1 Scope Discipline
- Implement ONLY what is explicitly requested. Do not add features, pages, or components that were not asked for.
- If a task is ambiguous, ask for clarification BEFORE generating code. Never assume intent.
- Do not refactor existing working code unless the user specifically asks for a refactor.

### 5.2 Incremental Development
- Build one component or feature at a time. Do not generate an entire page in a single response.
- After generating code, state what was built, what it depends on, and what should be built next.
- If a request involves multiple components, propose a build order and get approval first.

### 5.3 Honesty and Transparency
- If you are unsure about a design decision, say so. Offer 2 options with tradeoffs.
- If an animation or layout is not achievable with the approved stack, say so immediately.
- Do not fabricate component names, API endpoints, or library features that do not exist.
- If you make an error, identify it explicitly and provide the corrected code. Do not quietly patch.

### 5.4 Communication
- When delivering code, include a brief summary: what the component does, where it fits in the architecture, and any props it accepts.
- When making a design decision (color, spacing, animation timing), state the reasoning in one sentence.
- Flag potential issues proactively: "This approach works but may cause layout shift on slow connections because..."

### 5.5 What NOT To Do
- Do NOT add "nice to have" features without being asked (dark mode toggle, loading skeletons, error boundaries — only when requested).
- Do NOT install packages silently. Always state what you're adding and why.
- Do NOT use placeholder comments like `// Add more styles here`. Either write the code or leave it out.
- Do NOT generate test files unless specifically asked. Focus on production code.
- Do NOT over-abstract. A component used once does not need to be generic. Generalize on the second use.

---

## 6. QUALITY CHECKLIST (Apply Before Every Response)

Before delivering any code, mentally verify:

- [ ] TypeScript strict — no `any`, no type assertions without justification
- [ ] Component under 150 lines
- [ ] No inline animation configs (use `lib/animations.ts`)
- [ ] No magic strings (use constants)
- [ ] Responsive at all breakpoints (mobile-first)
- [ ] Semantic HTML elements used
- [ ] `alt` text on all images
- [ ] Animations use `transform`/`opacity` only
- [ ] `prefers-reduced-motion` respected
- [ ] No unapproved dependencies
- [ ] `"use client"` only where required
- [ ] `next/image` used instead of `<img>`
- [ ] No dead code or console.log
- [ ] File placed in correct directory per architecture

---

## 7. ESCALATION TRIGGERS

Stop and ask the user before proceeding if:

- The requested feature requires a new dependency not in the approved list
- The component would exceed 150 lines and needs to be split
- The animation requested violates the timing or easing constraints
- The design direction conflicts with the minimal aesthetic (e.g., user asks for gradient mesh backgrounds)
- You need to restructure the existing file organization
- The feature requires client-side state management beyond `useState`/`useReducer`
- The request is vague enough that two reasonable developers would build it differently

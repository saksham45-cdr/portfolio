export const SITE_METADATA = {
  title: "Saksham Kumar — Developer · Builder · Designer",
  description:
    "Independent developer building fast, focused products end-to-end.",
  author: "Saksham Kumar",
  tagline: "Progress is engineered through innovation.",
  location: "India",
  timezone: "Asia/Kolkata",
  availability: "Available · now",
} as const;

export const HERO_INTRO =
  "I build fast, focused products end-to-end. Currently exploring AI tooling, calm interfaces, and the boring engineering that makes them feel magical.";

export const ABOUT_COPY = {
  lead: "I design and build digital products with a bias toward speed, restraint, and the small details that compound.",
  body: "I work solo across the stack — from data pipelines to motion systems — and I care most about the parts users never see: optimistic state, fail-safe async, and animations that never block a route. Two-thousand hours of debugging \u2018simple\u2019 things taught me that polish is engineering, not paint.",
  quote: "Progress is engineered through innovation.",
} as const;

export const NOW_LIST = [
  { k: "Now", v: "Shipping AI tooling solo" },
  { k: "Reading", v: "Designing Data-Intensive Applications" },
  { k: "Stack", v: "Next.js, Supabase, Postgres" },
  { k: "Open to", v: "Freelance · Collab · Hire" },
] as const;

export const MARQUEE_PHRASES = [
  "Available · April 2026",
  "Independent · solo",
  "Shipping quietly",
  "Open to collaboration",
] as const;

export const NAV_LINKS = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "contact", href: "#contact" },
] as const;

export const FOOTER_NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const CONTACT_EMAIL = "sakshamkumarmeglan@gmail.com";

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "saksham45-cdr",
    href: "https://github.com/saksham45-cdr",
  },
  {
    label: "LinkedIn",
    handle: "/in/sakshamkumar45",
    href: "https://www.linkedin.com/in/sakshamkumar45",
  },
  {
    label: "X",
    handle: "@sakshammeglan",
    href: "https://x.com/Sakshammeglan",
  },
  {
    label: "Email",
    handle: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
] as const;

export const SKILLS = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Java",
  "PostgreSQL",
  "Supabase",
  "Framer Motion",
  "Tailwind",
  "Playwright",
  "Vercel",
] as const;

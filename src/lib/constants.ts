export const SITE_METADATA = {
  title: "Saksham Kumar",
  description: "Developer building fast, focused products.",
  author: "Saksham Kumar",
  tagline: "Progress is engineered through Innovation",
} as const;

export const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const CONTACT_EMAIL = "sakshamkumarmeglan@gmail.com";

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/saksham45-cdr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sakshamkumar45" },
  { label: "X", href: "https://x.com/Sakshammeglan" },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
] as const;

export const SKILLS = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Supabase",
  "PostgreSQL",
  "Framer Motion",
  "Vibecoding",
] as const;

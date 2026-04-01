import Link from "next/link";

import Container from "@/components/layout/Container";
import {
  FOOTER_NAV_LINKS,
  SITE_METADATA,
  SOCIAL_LINKS,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <Container>
        <div className="flex flex-col gap-10 py-16 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {SITE_METADATA.author}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {SITE_METADATA.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul
              className="flex flex-wrap gap-x-8 gap-y-2 md:flex-col md:items-end md:gap-2"
              role="list"
            >
              {FOOTER_NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-[var(--border)]" />

        <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[var(--text-secondary)]">
            © {year} {SITE_METADATA.author}
          </p>

          <ul className="flex flex-wrap items-center gap-6" role="list">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[var(--text-secondary)] transition-opacity duration-150 hover:opacity-60"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

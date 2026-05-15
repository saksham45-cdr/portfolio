"use client";

import { FOOTER_NAV_LINKS, SITE_METADATA, SOCIAL_LINKS } from "@/lib/constants";
import { useTzClock } from "@/lib/hooks/useTzClock";

export default function Footer() {
  const time = useTzClock(SITE_METADATA.timezone);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container-x">
        <div className="footer-grid">
          <div className="footer-col">
            <p className="signoff">
              <span className="serif-it">&ldquo;</span>
              Small surface, careful engineering.
              <span className="serif-it">&rdquo;</span>
            </p>
            <p>
              © {year} {SITE_METADATA.author}. Hand-built, no template.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigate</h4>
            <ul>
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Elsewhere</h4>
            <ul>
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Local</h4>
            <ul>
              <li><span style={{ color: "var(--text-primary)" }}>{SITE_METADATA.location}</span></li>
              <li>{time ? `${time} IST` : "—"}</li>
              <li style={{ color: "var(--text-mute)" }}>Replies within 24h</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>Built with care · Next.js · Framer Motion</div>
          <div className="clock">v.3.0 {time ? `· ${time}` : ""}</div>
        </div>
      </div>
    </footer>
  );
}

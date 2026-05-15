"use client";

import type { MouseEvent } from "react";

import { NAV_LINKS } from "@/lib/constants";
import { useScrollProgress } from "@/lib/hooks/useScrollProgress";

const SECTION_IDS = ["home", "work", "about", "contact"] as const;

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function onNavClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  scrollTo(href.slice(1));
}

export default function Navbar() {
  const { barRef, activeId } = useScrollProgress(SECTION_IDS);

  return (
    <>
      <div ref={barRef} className="scroll-progress" aria-hidden="true" />
      <nav className="nav" aria-label="Primary">
        <div className="nav-inner">
          <a href="#home" className="nav-brand" onClick={(e) => onNavClick(e, "#home")}>
            <span className="dot anim-pulse" aria-hidden="true" />
            <span>SK</span>
          </a>
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => onNavClick(e, link.href)}
                className={`nav-link ${id === "contact" ? "always" : ""} ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => onNavClick(e, "#contact")}
            className="nav-cta"
          >
            <span>get in touch</span>
            <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </>
  );
}

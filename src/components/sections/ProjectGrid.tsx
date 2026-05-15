"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import ProjectArt from "@/components/ui/ProjectArt";
import ProjectRow from "@/components/ui/ProjectRow";
import { PROJECTS } from "@/lib/projects";

/**
 * Floating preview thumb portaled to <body> so it isn't clipped by any
 * ancestor overflow. Position updates via direct style writes (no re-render).
 */
function HoverPreview({
  active,
  previewRef,
}: {
  active: number | null;
  previewRef: React.RefObject<HTMLDivElement | null>;
}) {
  if (typeof window === "undefined") return null;
  const project = active !== null ? PROJECTS[active] : null;
  return createPortal(
    <div
      ref={previewRef}
      className={`preview ${active !== null ? "show" : ""}`}
      aria-hidden="true"
    >
      {project ? <ProjectArt kind={project.kind} /> : null}
    </div>,
    document.body,
  );
}

export default function ProjectGrid() {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const sorted = [...PROJECTS].sort((a, b) => a.order - b.order);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = previewRef.current;
      if (!el) return;
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY - 30}px`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="work" className="section">
      <div className="container-x">
        <header className="section-head">
          <div>
            <span className="eyebrow" style={{ marginBottom: 18, display: "inline-flex" }}>
              Selected work
            </span>
            <h2 className="section-title">
              A few things <span className="serif-it">I&apos;ve</span>
              <br />
              built lately.
            </h2>
          </div>
          <div className="section-counter">
            <div>
              {String(sorted.length).padStart(2, "0")} / {String(sorted.length).padStart(2, "0")}
            </div>
            <div style={{ marginTop: 8, color: "var(--text-mute)" }}>2024 — 2026</div>
          </div>
        </header>

        <div className="work-list" onMouseLeave={() => setActive(null)}>
          {sorted.map((project, i) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={i}
              onHover={setActive}
            />
          ))}
        </div>
      </div>

      <HoverPreview active={active} previewRef={previewRef} />
    </section>
  );
}

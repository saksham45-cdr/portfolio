"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types/project";

import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/animations";

interface ProjectRowProps {
  project: Project;
  index: number;
  onHover: (index: number | null) => void;
}

export default function ProjectRow({ project, index, onHover }: ProjectRowProps) {
  const reduced = useReducedMotion();
  const isLive = Boolean(project.liveUrl);
  const n = String(index + 1).padStart(2, "0");

  return (
    <motion.a
      href={project.liveUrl ?? `#${project.slug}`}
      target={isLive ? "_blank" : undefined}
      rel={isLive ? "noreferrer" : undefined}
      className="work-item"
      onMouseEnter={() => onHover(index)}
      onFocus={() => onHover(index)}
      onBlur={() => onHover(null)}
      data-cursor={isLive ? "drag" : "hover"}
      data-cursor-label={isLive ? "VIEW LIVE" : "WIP"}
      variants={reduced ? undefined : fadeUpVariants}
      custom={index}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={VIEWPORT_ONCE}
    >
      <div className="idx">{n}</div>
      <div>
        <h3 className="title">
          {project.title}
          <em>, {project.subtitle.toLowerCase()}</em>
        </h3>
        <div className="meta">
          <span>{project.year}</span>
          <span className="sep" aria-hidden="true" />
          <span>{project.role ?? "Solo"}</span>
          <span className="sep" aria-hidden="true" />
          <span>{project.stack}</span>
        </div>
      </div>
      <div className="desc-col">
        <p className="desc">{project.description}</p>
        <div className="tags">
          {project.tags.slice(0, 5).map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
      <div className="open">{isLive ? "Live ↗" : "Soon"}</div>
    </motion.a>
  );
}

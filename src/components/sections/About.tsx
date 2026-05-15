"use client";

import { motion, useReducedMotion } from "framer-motion";

import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/animations";
import { ABOUT_COPY, NOW_LIST, SITE_METADATA, SKILLS } from "@/lib/constants";

export default function About() {
  const reduced = useReducedMotion();
  const inView = (i: number) =>
    reduced
      ? {}
      : {
          variants: fadeUpVariants,
          custom: i,
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: VIEWPORT_ONCE,
        };

  return (
    <section id="about" className="section">
      <div className="container-x">
        <header className="section-head">
          <motion.div {...inView(0)}>
            <span className="eyebrow" style={{ marginBottom: 18, display: "inline-flex" }}>
              About
            </span>
            <h2 className="section-title">
              Engineering
              <br />
              <span className="serif-it">small, careful</span>
              <br />
              software.
            </h2>
          </motion.div>
          <motion.div className="section-counter" {...inView(1)}>
            <div>Independent</div>
            <div style={{ marginTop: 8, color: "var(--text-mute)" }}>
              {SITE_METADATA.location}
            </div>
          </motion.div>
        </header>

        <div className="about-grid">
          <motion.div className="about-prose" {...inView(0)}>
            <p>{ABOUT_COPY.lead}</p>
            <p>{ABOUT_COPY.body}</p>
            <p style={{ marginTop: 28 }}>
              <span className="serif-it" style={{ fontSize: "1.4em", color: "var(--accent)" }}>&ldquo;</span>
              <em>{ABOUT_COPY.quote}</em>
              <span className="serif-it" style={{ fontSize: "1.4em", color: "var(--accent)" }}>&rdquo;</span>
            </p>
          </motion.div>

          <aside className="about-side">
            <motion.div className="about-card" {...inView(1)}>
              <div className="label">Stack</div>
              <div className="skills">
                {SKILLS.map((s) => (
                  <span key={s} className="skill">{s}</span>
                ))}
              </div>
            </motion.div>

            <motion.div className="about-card" {...inView(2)}>
              <div className="label">Currently</div>
              <div className="now-list">
                {NOW_LIST.map((row) => (
                  <div key={row.k} className="now-row">
                    <div className="k">{row.k}</div>
                    <div className="v">{row.v}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}

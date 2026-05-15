"use client";

import { motion, useReducedMotion } from "framer-motion";

import Avatar from "@/components/ui/Avatar";
import LineReveal from "@/components/ui/LineReveal";
import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/animations";
import { HERO_INTRO, SITE_METADATA } from "@/lib/constants";
import { useTzClock } from "@/lib/hooks/useTzClock";

function StatusPill() {
  const [head, rest] = SITE_METADATA.availability.split("·").map((s) => s.trim());
  return (
    <span className="status-pill">
      <span className="live anim-pulse" aria-hidden="true" />
      <span><strong>{head}</strong>{rest ? ` · ${rest}` : ""}</span>
    </span>
  );
}

function ScrollCue() {
  return (
    <div className="scroll-cue" aria-hidden="true">
      <span>Scroll</span>
      <span className="bar"><span className="anim-scroll-cue" style={{ position: "absolute", inset: 0, background: "var(--text-primary)" }} /></span>
    </div>
  );
}

export default function Hero() {
  const time = useTzClock(SITE_METADATA.timezone);
  const reduced = useReducedMotion();
  const fadeUpProps = (i: number) =>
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
    <section id="home" className="hero">
      <div className="container-x">
        <div className="hero-meta">
          <motion.div {...fadeUpProps(0)}>
            <StatusPill />
          </motion.div>
          <motion.div {...fadeUpProps(1)}>
            <Avatar initials="SK" tag="the dev" />
          </motion.div>
        </div>

        <h1 className="hero-headline">
          <LineReveal delayIndex={0}>Developer.</LineReveal>
          <span className="indent" style={{ display: "block" }}>
            <LineReveal delayIndex={1}>
              Builder<span className="serif-it"> &amp; </span>designer.
            </LineReveal>
          </span>
          <LineReveal delayIndex={2}>
            <span className="serif-it">Shipping</span> quietly.
          </LineReveal>
        </h1>

        <div className="hero-footer">
          <motion.div className="col" {...fadeUpProps(4)}>
            <span className="eyebrow">Currently</span>
            <p>{HERO_INTRO}</p>
          </motion.div>
          <motion.div className="col center" {...fadeUpProps(5)}>
            <ScrollCue />
          </motion.div>
          <motion.div className="col right" {...fadeUpProps(6)}>
            <span className="eyebrow">
              {SITE_METADATA.location}
              {time ? ` · ${time}` : ""}
            </span>
            <p>
              Independent developer. Working solo, end to end, on a small
              number of careful products.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Dancing_Script } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

export default function SignatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [glowActive, setGlowActive] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Trigger once when section enters the viewport — never replays.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // isVisible collapses the two paths: animated (triggered) and instant (reduced motion).
  const isVisible = triggered || !!prefersReducedMotion;

  // Activate the glow after the writing animation finishes.
  // For reduced motion: instant. For animated: after reveal (0.3s delay + 2.2s duration + buffer).
  useEffect(() => {
    if (!isVisible) return;
    const delay = prefersReducedMotion ? 0 : 2800;
    const t = setTimeout(() => setGlowActive(true), delay);
    return () => clearTimeout(t);
  }, [isVisible, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Personal signature"
      className="flex flex-col items-center py-20"
    >
      {/*
       * Outer wrapper fades up when visible.
       * initial={false} skips all framer-motion state when reduced motion is on,
       * rendering the element directly in its final resting state.
       */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-4"
      >
        {/*
         * Clip-path reveal: starts fully clipped from the right (100%) and
         * expands left → right, simulating a pen writing across the name.
         */}
        <motion.div
          initial={prefersReducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={isVisible ? { clipPath: "inset(0 0% 0 0)" } : {}}
          transition={{
            duration: 2.2,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.3,
          }}
        >
          <span
            className={`${dancingScript.className} select-none text-5xl md:text-6xl`}
            style={{
              // Soft gradient: near-white → purple tint → back to near-white.
              background:
                "linear-gradient(135deg, var(--text-primary) 0%, #9aabff 55%, var(--text-primary) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              // Glow activates via a CSS transition after the write completes.
              // globals.css already collapses transition-duration to ~0 for reduced-motion users.
              filter: glowActive
                ? "drop-shadow(0 0 14px rgba(124, 156, 255, 0.38))"
                : "none",
              transition: "filter 1.2s ease",
            }}
          >
            Saksham Kumar
          </span>
        </motion.div>

        {/*
         * Decorative underline: a gentle curve drawn from left to right,
         * starting after the text reveal finishes (~2.5 s total).
         * pathLength 0 → 1 is framer-motion's built-in SVG drawing primitive.
         */}
        <svg
          viewBox="0 0 300 18"
          width="300"
          height="18"
          aria-hidden="true"
          focusable="false"
          className="overflow-visible"
        >
          <defs>
            <linearGradient
              id="sig-underline-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="var(--text-secondary)"
                stopOpacity="0.3"
              />
              <stop offset="50%" stopColor="#7c9cff" stopOpacity="0.65" />
              <stop
                offset="100%"
                stopColor="var(--text-secondary)"
                stopOpacity="0.15"
              />
            </linearGradient>
          </defs>
          <motion.path
            d="M 5 11 Q 75 5 150 10 Q 225 15 295 7"
            stroke="url(#sig-underline-gradient)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={isVisible ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 2.1 }}
          />
        </svg>
      </motion.div>
    </section>
  );
}

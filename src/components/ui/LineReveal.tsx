"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { lineMaskVariants, VIEWPORT_ONCE } from "@/lib/animations";

interface LineRevealProps {
  children: ReactNode;
  delayIndex?: number;
  className?: string;
}

/**
 * LineReveal — wraps one line of text in an overflow-clip mask and slides the
 * text up from below on first viewport entry. Use one per visual line in a
 * headline; pass an incrementing delayIndex to stagger them.
 */
export default function LineReveal({
  children,
  delayIndex = 0,
  className,
}: LineRevealProps) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <span className={`reveal-line ${className ?? ""}`}>{children}</span>;
  }
  return (
    <motion.span
      className={`reveal-line ${className ?? ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.span
        style={{ display: "inline-block" }}
        variants={lineMaskVariants}
        custom={delayIndex}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

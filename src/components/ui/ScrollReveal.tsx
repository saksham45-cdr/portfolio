"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { revealVariants } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function ScrollReveal({
  children,
  className,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      variants={revealVariants}
      custom={delay}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      animate={prefersReducedMotion || isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

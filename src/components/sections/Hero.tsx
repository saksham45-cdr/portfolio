"use client";

import { motion } from "framer-motion";

import Container from "@/components/layout/Container";
import {
  heroContainerVariants,
  heroItemVariants,
  scrollBounceConfig,
} from "@/lib/animations";

export default function Hero() {
  return (
    <motion.section
      id="hero"
      className="relative flex min-h-screen items-center pt-16"
      variants={heroContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <Container>
        <motion.h1
          className="text-4xl font-semibold leading-none tracking-tight md:text-5xl lg:text-7xl"
          variants={heroItemVariants}
        >
          Developer.
          <br />
          Builder.
          <br />
          Designer.
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg"
          variants={heroItemVariants}
        >
          Crafting performant, minimal interfaces with a focus on experience and
          craft.
        </motion.p>
      </Container>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-secondary)]"
        variants={heroItemVariants}
        aria-hidden="true"
      >
        <motion.div
          animate={scrollBounceConfig.animate}
          transition={scrollBounceConfig.transition}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

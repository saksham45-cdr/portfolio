import type { Variants } from "framer-motion";

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;
const EASE_SMOOTH = [0.65, 0, 0.35, 1] as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

export const heroContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const lineMaskVariants: Variants = {
  hidden: { y: "110%" },
  visible: (i: number = 0) => ({
    y: 0,
    transition: { duration: 0.9, ease: EASE_SMOOTH, delay: i * 0.12 },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT, delay: i * 0.08 },
  }),
};

export const scrollBounceConfig = {
  animate: { y: [0, 6, 0] },
  transition: {
    duration: 1.2,
    ease: "easeInOut" as const,
    repeat: Infinity,
  },
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT, delay },
  }),
};

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: "easeIn" } },
};

export const navMenuVariants: Variants = {
  closed: { opacity: 0, y: -8, transition: { duration: 0.2, ease: "easeIn" } },
  open: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } },
};

export const VIEWPORT_ONCE = { once: true, margin: "0px 0px -10% 0px" } as const;

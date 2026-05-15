"use client";

import { motion, useReducedMotion } from "framer-motion";

import Magnetic from "@/components/ui/Magnetic";
import { fadeUpVariants, VIEWPORT_ONCE } from "@/lib/animations";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/constants";

function ArrowOut() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M4 14 L14 4 M6 4 H14 V12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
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
    <section id="contact" className="contact">
      <div className="container-x">
        <div className="contact-stage">
          <motion.div className="contact-eyebrow" {...inView(0)}>
            Let&apos;s make something
          </motion.div>
          <motion.h2 className="contact-headline" {...inView(1)}>
            Got an idea
            <br />
            worth <em>building?</em>
          </motion.h2>

          <motion.div className="magnetic-wrap" {...inView(2)}>
            <Magnetic strength={0.45}>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="magnetic-cta"
                data-cursor="drag"
                data-cursor-label="EMAIL"
              >
                <span className="inner">
                  <span>Get in touch</span>
                  <ArrowOut />
                </span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="socials" {...inView(3)}>
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                className="social"
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-handle={s.handle}
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

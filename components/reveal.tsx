"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Small offset used to stagger adjacent reveals. */
  delay?: number;
};

/**
 * One-time upward reveal on entry, used for whole sections only — not for every
 * card, and never looping.
 *
 * Reduced motion is honored twice over: `useReducedMotion` collapses the
 * duration to zero here, and a `[data-reveal]` rule in app/globals.css forces
 * the resting state with `!important`, which also covers the server render
 * before hydration. The element type never changes between server and client,
 * so there is no hydration mismatch.
 *
 * With JavaScript disabled, Motion's inline `opacity: 0` would hide the
 * content, so app/layout.tsx ships a `<noscript>` override.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.52, ease: [0.22, 0.61, 0.36, 1], delay }
      }
    >
      {children}
    </motion.div>
  );
}

"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";

/** Loads only the animation features we use, and honours the OS "reduce motion" setting. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  /** Animate as soon as the page loads (hero) instead of when scrolled into view. */
  onLoad?: boolean;
  className?: string;
};

/**
 * The hero gets one gentle fade + rise on load; everything else is simply visible.
 * Scroll-triggered fades left sections blank when jumped to from the nav, so they were removed.
 * With reduced motion on, Motion skips the movement.
 */
export function Reveal({ children, delay = 0, onLoad = false, className }: RevealProps) {
  if (!onLoad) return <div className={className}>{children}</div>;
  // Start at 0.01 (not 0) so the hero stays eligible as the page's "largest paint" (page-speed score).
  return (
    <m.div
      className={className}
      initial={{ opacity: 0.01, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </m.div>
  );
}

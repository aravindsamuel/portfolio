"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/**
 * The Experience timeline rail. A faint full-height line, plus a violet line
 * that fills from the top as the section scrolls past the middle of the screen.
 */
export function TimelineLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute w-px ${className ?? ""}`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-line-2 via-line-2 to-transparent" />
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-violet-hi via-violet to-violet/0 shadow-[0_0_12px_rgb(176_140_255/0.6)]"
      />
    </div>
  );
}

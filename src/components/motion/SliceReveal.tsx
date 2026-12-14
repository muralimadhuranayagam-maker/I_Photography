"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Covers its parent (which must be `relative`) with a few vertical slices that
 * lift away one after another the first time the photo scrolls into view.
 */
export function SliceReveal({
  slices = 5,
  color = "#efefef",
  delay = 0,
}: {
  slices?: number;
  color?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[2] flex">
      {Array.from({ length: slices }, (_, i) => (
        <motion.span
          key={i}
          className="h-full flex-1 origin-top"
          style={{ backgroundColor: color, marginLeft: i === 0 ? 0 : -1 }}
          initial={{ scaleY: 1 }}
          animate={inView ? { scaleY: 0 } : undefined}
          transition={{
            duration: 0.75,
            delay: delay + i * 0.07,
            ease: [0.7, 0, 0.2, 1],
          }}
        />
      ))}
    </div>
  );
}

"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Covers its parent (which must be `relative`) with a few vertical slices that
 * lift away one after another the first time the photo scrolls into view.
 * Phones get a single soft fade instead (the slices looked broken on small cards).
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
      <motion.span
        className="absolute inset-0 sm:hidden"
        style={{ backgroundColor: color }}
        initial={{ opacity: 1 }}
        animate={inView ? { opacity: 0 } : undefined}
        transition={{ duration: 0.6, delay: delay + 0.15, ease: "easeOut" }}
      />
      {Array.from({ length: slices }, (_, i) => (
        <motion.span
          key={i}
          className="hidden h-full flex-1 origin-top sm:block"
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

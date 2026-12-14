"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/**
 * Full-screen, scroll-driven photo viewer for album pages.
 * The screen stays pinned while you scroll; each step wipes the next photo in
 * from below, with "Next ( 02 / 06 )" on the left and "Keep scrolling" on the right.
 */

const MAX_PHOTOS = 6;
const STEP_SVH = 70; // scroll distance per photo

export interface ViewerPhoto {
  url: string;
  alt: string;
  caption?: string;
}

export function AlbumScrollViewer({
  photos,
  title,
  nextLabel,
  keepLabel,
  onOpen,
}: {
  photos: ViewerPhoto[];
  title: string;
  nextLabel: string;
  keepLabel: string;
  onOpen: (index: number) => void;
}) {
  const list = photos.slice(0, MAX_PHOTOS);
  const n = list.length;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    setActive((prev) => (prev === i ? prev : i));
  });

  if (n === 0) return null;

  if (reduce) {
    return (
      <div className="container-apple grid gap-6 py-16 sm:grid-cols-2">
        {list.map((p, i) => (
          <button
            key={p.url + i}
            type="button"
            onClick={() => onOpen(i)}
            className="relative aspect-[3/4] cursor-pointer overflow-hidden bg-[#eee]"
          >
            <Image src={p.url} alt={p.alt} fill sizes="50vw" className="object-cover" />
          </button>
        ))}
      </div>
    );
  }

  const pad = (v: number) => String(v).padStart(2, "0");
  const current = list[active];

  return (
    <div ref={ref} className="relative bg-[#f4f4f2]" style={{ height: `${100 + (n - 1) * STEP_SVH}svh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Corner brackets */}
        <span aria-hidden className="absolute left-5 top-[76px] h-7 w-7 border-l border-t border-[#0a0a0a]/40 sm:left-8" />
        <span aria-hidden className="absolute right-5 top-[76px] h-7 w-7 border-r border-t border-[#0a0a0a]/40 sm:right-8" />
        <span aria-hidden className="absolute bottom-6 left-5 h-7 w-7 border-b border-l border-[#0a0a0a]/40 sm:left-8" />
        <span aria-hidden className="absolute bottom-6 right-5 h-7 w-7 border-b border-r border-[#0a0a0a]/40 sm:right-8" />

        <p className="absolute left-1/2 top-[84px] -translate-x-1/2 text-[11px] uppercase tracking-[0.24em] text-[#6b6b6b]">
          {title}
        </p>

        {/* Side labels */}
        <p className="absolute left-6 top-1/2 hidden -translate-y-1/2 text-[12px] uppercase tracking-[0.18em] text-[#0a0a0a] sm:left-10 sm:block">
          {nextLabel} <span className="text-[#8a8a8a]">( {pad(Math.min(active + 2, n))} / {pad(n)} )</span>
        </p>
        <p className="absolute right-6 top-1/2 hidden -translate-y-1/2 text-[12px] uppercase tracking-[0.18em] text-[#0a0a0a] sm:right-10 sm:block">
          {keepLabel}
        </p>

        {/* Photo stack: each new photo wipes in from below */}
        <button
          type="button"
          onClick={() => onOpen(active)}
          aria-label={current.alt}
          className="relative aspect-[3/4] h-[62svh] max-h-[680px] max-w-[78vw] cursor-zoom-in overflow-hidden bg-[#e6e6e6]"
        >
          {list.map((p, i) => (
            <motion.div
              key={p.url + i}
              className="absolute inset-0"
              initial={false}
              animate={{
                clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                scale: i === active ? 1 : 1.06,
              }}
              transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
              style={{ zIndex: i }}
            >
              <Image
                src={p.url}
                alt={i === active ? p.alt : ""}
                fill
                sizes="(max-width: 640px) 78vw, 520px"
                className="object-cover"
                priority={i < 2}
              />
            </motion.div>
          ))}
        </button>

        {/* Caption + phone labels + progress */}
        <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3 px-6 text-center">
          {current.caption && (
            <p className="max-w-md text-[13px] text-[#5c5c5c]">{current.caption}</p>
          )}
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a] sm:hidden">
            {pad(active + 1)} / {pad(n)} · {keepLabel}
          </p>
          <div className="h-px w-40 bg-[#0a0a0a]/15">
            <motion.div className="h-full bg-[#0a0a0a]" style={{ width: bar }} />
          </div>
        </div>
      </div>
    </div>
  );
}

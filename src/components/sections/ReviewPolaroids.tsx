"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReviewItem } from "@/lib/types";
import { stockPhoto } from "@/lib/fallback-data";
import { cn } from "@/lib/utils";

/**
 * Reviews on a dark grey band, with each couple's photo as a polaroid floating
 * around the quote. Polaroids drift at different speeds while scrolling (parallax);
 * the active review's polaroid sits straight and bright, the rest stay dimmed.
 * Clicking a polaroid shows that couple's words.
 */

const AUTO_ADVANCE_MS = 7000;

/** Desktop slots around the quote: left %, top %, tilt, parallax distance (px). */
const SLOTS: Array<{ left: string; top: string; rotate: number; travel: number }> = [
  { left: "3%", top: "7%", rotate: -6, travel: -90 },
  { left: "83%", top: "5%", rotate: 5, travel: 70 },
  { left: "9%", top: "40%", rotate: 4, travel: 120 },
  { left: "77%", top: "42%", rotate: -4, travel: -60 },
  { left: "4%", top: "72%", rotate: -3, travel: 50 },
  { left: "82%", top: "74%", rotate: 6, travel: -110 },
];

function Polaroid({
  review,
  photo,
  active,
  onSelect,
  progress,
  slot,
  reduce,
}: {
  review: ReviewItem;
  photo: string;
  active: boolean;
  onSelect: () => void;
  progress: MotionValue<number>;
  slot: (typeof SLOTS)[number];
  reduce: boolean;
}) {
  const y = useTransform(progress, [0, 1], [slot.travel, -slot.travel]);
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={review.coupleNames}
      aria-pressed={active}
      className="absolute w-[150px] cursor-pointer xl:w-[170px]"
      style={{ left: slot.left, top: slot.top, y: reduce ? 0 : y }}
      animate={{
        rotate: active ? 0 : slot.rotate,
        scale: active ? 1.08 : 1,
        opacity: active ? 1 : 0.5,
      }}
      whileHover={{ opacity: 1, scale: active ? 1.08 : 1.04 }}
      transition={{ type: "spring", stiffness: 160, damping: 22 }}
    >
      <PolaroidCard photo={photo} caption={review.coupleNames} />
    </motion.button>
  );
}

function PolaroidCard({ photo, caption }: { photo: string; caption: string }) {
  return (
    <span className="block bg-[#f7f5f0] p-2.5 pb-0 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <span className="relative block aspect-square overflow-hidden bg-[#ddd]">
        <Image src={photo} alt="" fill sizes="170px" className="object-cover" />
      </span>
      <span className="block truncate py-2.5 text-left font-[family-name:var(--font-serif)] text-[14px] italic text-[#3a3a3a]">
        {caption}
      </span>
    </span>
  );
}

export function ReviewPolaroids({
  reviews,
  label,
  prevLabel,
  nextLabel,
  ratingText,
}: {
  reviews: ReviewItem[];
  label: string;
  prevLabel: string;
  nextLabel: string;
  ratingText: string;
}) {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setInterval(() => setActive((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;
  const go = (dir: 1 | -1) => setActive((i) => (i + dir + count) % count);
  const photoOf = (r: ReviewItem, i: number) => r.photo || stockPhoto(7 + i * 2, 600, 600);
  const review = reviews[active];
  const shown = reviews.slice(0, SLOTS.length);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden bg-[#2a2a2a] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Floating polaroids (large screens) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="pointer-events-auto">
          {shown.map((r, i) => (
            <Polaroid
              key={r.id}
              review={r}
              photo={photoOf(r, i)}
              active={i === active}
              onSelect={() => setActive(i)}
              progress={scrollYProgress}
              slot={SLOTS[i]}
              reduce={reduce}
            />
          ))}
        </div>
      </div>

      <div className="container-apple relative py-20 md:py-28 lg:flex lg:min-h-[760px] lg:items-center lg:justify-center">
        <div className="mx-auto max-w-[480px] text-center xl:max-w-[560px]">
          <p className="mono-label !flex justify-center !text-white/60 before:!bg-white/35">{label}</p>

          {/* Small polaroid row (phones / tablets) */}
          <div className="mx-[calc(-1*max(22px,4.5vw))] mt-10 flex gap-3.5 overflow-x-auto px-[max(22px,4.5vw)] pt-2 pb-3 [mask-image:linear-gradient(to_right,transparent,#000_22px,#000_calc(100%-40px),transparent)] [scrollbar-width:none] sm:gap-4 lg:hidden [&::-webkit-scrollbar]:hidden">
            {shown.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={r.coupleNames}
                aria-pressed={i === active}
                className={cn(
                  "w-[96px] shrink-0 cursor-pointer transition-all duration-300 sm:w-[112px]",
                  i === active ? "opacity-100" : "opacity-45"
                )}
                style={{ rotate: i === active ? "0deg" : `${SLOTS[i].rotate / 2}deg` }}
              >
                <PolaroidCard photo={photoOf(r, i)} caption={r.coupleNames} />
              </button>
            ))}
          </div>

          <div className="relative mt-10 min-h-[260px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={review.id}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <blockquote className="font-[family-name:var(--font-serif)] text-[24px] font-light leading-[1.4] text-white sm:text-[30px]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-[15px] font-medium">{review.coupleNames}</p>
                  <p className="mt-1 text-[13px] text-white/55">
                    {review.weddingType}
                    {review.venue ? ` · ${review.venue}` : ""}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {count > 1 && (
            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={prevLabel}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 transition-colors hover:border-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[56px] font-display text-[13px] tabular-nums text-white/60">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={nextLabel}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 transition-colors hover:border-white"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <p className="mt-8 text-[13px] text-white/50">
            ★★★★★ <span className="ml-2">{ratingText}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

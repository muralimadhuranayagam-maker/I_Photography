"use client";

import React from "react";
import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";

/* ---- Headline choreography, as fractions of the gimbal intro (0 = drop starts, 1 = rotation ends) ---- */
const LEAD_START = 0.03; // "Let's"
const LEAD_STEP = 0.085; // gap between "Let's" · "make" · "something"
const LEAD_DUR = 0.14;
const BIG_IN = [0.29, 0.38] as const; // "EXTRA" lands
const STRETCH = [0.36, 0.56] as const; // extra A's pour out one by one: EXTRAAAAAA
const SHRINK = [0.6, 0.9] as const; // …then fold back in, last first
const ORDINARY = [0.66, 0.99] as const; // while "ordinary" types in letter by letter
const EXTRA_AS = 5;

const EASE = (t: number) => 1 - Math.pow(1 - t, 3);

/** A letter whose width opens / closes, so neighbours glide instead of jumping. */
function Letter({
  progress,
  open,
  close,
  children,
  className,
}: {
  progress: MotionValue<number>;
  open: [number, number];
  close?: [number, number];
  children: string;
  className?: string;
}) {
  const amount = useTransform(progress, (p) => {
    const o = EASE(
      Math.min(1, Math.max(0, (p - open[0]) / (open[1] - open[0]))),
    );
    const c = close
      ? EASE(Math.min(1, Math.max(0, (p - close[0]) / (close[1] - close[0]))))
      : 0;
    return o * (1 - c);
  });
  const maxWidth = useTransform(amount, (a) =>
    a >= 1 ? "none" : `${a * 0.9}em`,
  );
  const opacity = useTransform(amount, (a) => Math.min(1, a * 1.6 - 0.2));
  const y = useTransform(amount, (a) => `${(1 - a) * 0.18}em`);
  return (
    <motion.span
      className={className}
      style={{
        display: "inline-block",
        maxWidth,
        opacity,
        y,
        overflowX: "clip",
        overflowY: "visible",
        verticalAlign: "top",
        whiteSpace: "pre",
      }}
    >
      {children}
    </motion.span>
  );
}

function Word({
  progress,
  index,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  children: string;
}) {
  const start = LEAD_START + index * LEAD_STEP;
  const t = useTransform(progress, [start, start + LEAD_DUR], [0, 1], {
    clamp: true,
    ease: EASE,
  });
  const y = useTransform(t, (v) => `${(1 - v) * 0.6}em`);
  const filter = useTransform(t, (v) => `blur(${((1 - v) * 8).toFixed(2)}px)`);
  return (
    <motion.span className="inline-block" style={{ opacity: t, y, filter }}>
      {children}
    </motion.span>
  );
}

interface HeroHeadlineProps {
  progress: MotionValue<number>;
  lead: string;
  strong: string;
  soft: string;
}

/**
 * "Let's make something EXTRAordinary", built in step with the gimbal:
 * the lead words rise one by one, EXTRA lands and stretches into EXTRAAAAAA,
 * then the spare A's fold away as "ordinary" types in beside it.
 * At progress 1 it is exactly the static headline.
 */
export function HeroHeadline({
  progress,
  lead,
  strong,
  soft,
}: HeroHeadlineProps) {
  const words = lead.split(/\s+/).filter(Boolean);
  const big = useTransform(progress, [BIG_IN[0], BIG_IN[1]], [0, 1], {
    clamp: true,
    ease: EASE,
  });
  const bigY = useTransform(big, (v) => `${(1 - v) * 0.35}em`);
  const bigScale = useTransform(big, [0, 1], [0.96, 1]);
  const last = strong.slice(-1);

  // Minimal graphic: a hairline that measures the word as it stretches, then fades away
  const line = useTransform(progress, (p) => {
    if (p < BIG_IN[0]) return 0;
    if (p < STRETCH[1]) return EASE((p - BIG_IN[0]) / (STRETCH[1] - BIG_IN[0]));
    return 1;
  });
  const lineOpacity = useTransform(
    progress,
    [BIG_IN[0], BIG_IN[1], 0.88, 1],
    [0, 1, 1, 0],
    { clamp: true },
  );
  const dotOpacity = useTransform(
    progress,
    [STRETCH[0], STRETCH[0] + 0.04, 0.86, 0.95],
    [0, 1, 1, 0],
    { clamp: true },
  );
  const dotLeft = useTransform(line, (v) => `calc(${v * 100}% - 3px)`);

  // Once the intro is over, render the plain headline so the resting state is pixel-identical
  const [done, setDone] = React.useState(() => progress.get() >= 1);
  useMotionValueEvent(progress, "change", (p) => setDone(p >= 1));

  if (done) {
    return (
      <h1 className="m-0">
        <span className="block text-[clamp(28px,4.1vw,66px)] font-medium leading-[1.1] tracking-[-0.01em]">
          {lead}
        </span>{" "}
        <span className="block whitespace-nowrap text-[clamp(38px,12vw,72px)] leading-none tracking-[-0.02em] md:text-[clamp(48px,7vw,112px)]">
          <span className="font-medium text-black">{strong}</span>
          <span className="font-normal text-[#6b6b6b]">{soft}</span>
        </span>
      </h1>
    );
  }

  return (
    <h1 className="m-0">
      <span className="sr-only">
        {lead} {strong}
        {soft}
      </span>
      <span
        aria-hidden="true"
        className="block text-[clamp(28px,4.1vw,66px)] font-medium leading-[1.1] tracking-[-0.01em]"
      >
        {words.map((w, i) => (
          <React.Fragment key={i}>
            <Word progress={progress} index={i}>
              {w}
            </Word>
            {i < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </span>{" "}
      <motion.span
        aria-hidden="true"
        style={{
          opacity: big,
          y: bigY,
          scale: bigScale,
          transformOrigin: "left bottom",
        }}
        className="relative block whitespace-nowrap text-[clamp(38px,12vw,72px)] leading-none tracking-[-0.02em] md:text-[clamp(48px,7vw,112px)]"
      >
        <span className="relative inline-block">
          <span className="font-medium text-black">
            {strong}
            {Array.from({ length: EXTRA_AS }, (_, i) => {
              const o0 =
                STRETCH[0] + (i / EXTRA_AS) * (STRETCH[1] - STRETCH[0]) * 0.8;
              const o1 = o0 + (STRETCH[1] - STRETCH[0]) * 0.36;
              // fold back last-in, first-out
              const k = EXTRA_AS - 1 - i;
              const c0 =
                SHRINK[0] + (k / EXTRA_AS) * (SHRINK[1] - SHRINK[0]) * 0.75;
              const c1 = c0 + (SHRINK[1] - SHRINK[0]) * 0.32;
              return (
                <Letter
                  key={i}
                  progress={progress}
                  open={[o0, o1]}
                  close={[c0, c1]}
                >
                  {last}
                </Letter>
              );
            })}
          </span>
          <span className="font-normal text-[#6b6b6b]">
            {Array.from(soft).map((ch, i, arr) => {
              const s0 =
                ORDINARY[0] +
                (i / arr.length) * (ORDINARY[1] - ORDINARY[0]) * 0.78;
              const s1 = s0 + (ORDINARY[1] - ORDINARY[0]) * 0.24;
              return (
                <Letter key={i} progress={progress} open={[s0, s1]}>
                  {ch}
                </Letter>
              );
            })}
          </span>

          {/* hairline + travelling dot under the word */}
          <motion.span
            className="pointer-events-none absolute -bottom-[0.14em] left-0 h-px w-full origin-left bg-black/25"
            style={{ scaleX: line, opacity: lineOpacity }}
          />
          <motion.span
            className="pointer-events-none absolute -bottom-[calc(0.14em+2.5px)] h-[6px] w-[6px] rounded-full bg-black"
            style={{ left: dotLeft, opacity: dotOpacity }}
          />
        </span>
      </motion.span>
    </h1>
  );
}

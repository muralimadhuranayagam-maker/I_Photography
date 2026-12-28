"use client";

import React from "react";
import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";

/* ---- Headline choreography, as fractions of the gimbal intro (0 = drop starts, 1 = rotation ends) ---- */
const LEAD_START = 0.05; // "Let's"
const LEAD_STEP = 0.11; // gap between "Let's" · "make" · "something"
const LEAD_DUR = 0.16;
const BIG_IN = [0.4, 0.54] as const; // "EXTRA" lands
const ORDINARY = [0.56, 0.97] as const; // "ordinary" types in below it, letter by letter

/* Same lines and indents as the closing zoom (HeroFinale), so the zoom only has to enlarge them */
const LEAD_TYPE =
  "block max-w-[50vw] text-[clamp(28px,4.1vw,66px)] font-medium leading-[1.1] tracking-[-0.01em] md:max-w-none";
const BIG_TYPE =
  "block whitespace-nowrap text-[clamp(38px,12vw,72px)] leading-none tracking-[-0.02em] md:text-[clamp(48px,7vw,112px)] md:leading-[0.95]";
const SOFT_TYPE = "ml-[0.24em] block w-max font-normal text-[#6b6b6b] md:ml-[0.8em]";

const EASE = (t: number) => 1 - Math.pow(1 - t, 3);

/** A letter whose width opens, so neighbours glide instead of jumping. */
function Letter({
  progress,
  open,
  children,
  className,
}: {
  progress: MotionValue<number>;
  open: [number, number];
  children: string;
  className?: string;
}) {
  const amount = useTransform(progress, (p) =>
    EASE(Math.min(1, Math.max(0, (p - open[0]) / (open[1] - open[0])))),
  );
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
 * the lead words rise one by one, EXTRA lands, then "ordinary" types in on the line below.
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

  // Once the intro is over, render the plain headline so the resting state is pixel-identical
  const [done, setDone] = React.useState(() => progress.get() >= 1);
  useMotionValueEvent(progress, "change", (p) => setDone(p >= 1));

  return (
    <h1 className="m-0">
      <span className="sr-only">
        {lead} {strong}
        {soft}
      </span>
      {done ? (
        // data-hero-from: where each word starts when the closing zoom (HeroFinale) takes over
        <span aria-hidden="true" className="block">
          <span className={LEAD_TYPE}>
            {words.map((w, i) => (
              <React.Fragment key={i}>
                <span data-hero-from="">{w}</span>
                {i < words.length - 1 && " "}
              </React.Fragment>
            ))}
          </span>
          <span className={BIG_TYPE}>
            <span className="block w-max font-medium text-black">
              <span data-hero-from="">{strong}</span>
            </span>
            <span className={SOFT_TYPE}>
              <span data-hero-from="">{soft}</span>
            </span>
          </span>
        </span>
      ) : (
        <span aria-hidden="true" className="block">
          <span className={LEAD_TYPE}>
            {words.map((w, i) => (
              <React.Fragment key={i}>
                <Word progress={progress} index={i}>
                  {w}
                </Word>
                {i < words.length - 1 && " "}
              </React.Fragment>
            ))}
          </span>
          <span className={BIG_TYPE}>
            <motion.span
              style={{ opacity: big, y: bigY, scale: bigScale, transformOrigin: "left bottom" }}
              className="block w-max font-medium text-black"
            >
              {strong}
            </motion.span>
            <span className={SOFT_TYPE}>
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
          </span>
        </span>
      )}
    </h1>
  );
}

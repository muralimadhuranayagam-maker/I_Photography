"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { CurvedStrip } from "@/components/portfolio/CurvedStrip";
import type { PhotoItem } from "@/lib/types";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Cinematic opening of the About section:
 * 1. A full-screen dark photo stays pinned while the word (e.g. "ABOUT")
 *    breaks apart, its letters drifting out towards the corners.
 * 2. A large statement below lights up word by word, grey → white, as you scroll.
 */

/** Where each letter ends up, as fractions of the stage (x, y). */
const CORNERS_4: Array<[number, number]> = [
  [0.12, 0.2], // I → top left
  [0.88, 0.2], // R → top right
  [0.12, 0.85], // A → bottom left
  [0.88, 0.85], // I → bottom right
];
const LETTER_TARGETS: Array<[number, number]> = [
  [0.13, 0.2], // A → top left
  [0.86, 0.2], // B → top right
  [0.44, 0.85], // O → bottom middle
  [0.55, 0.85], // U → bottom middle
  [0.87, 0.85], // T → bottom right
];

function targetFor(i: number, n: number): [number, number] {
  if (n === CORNERS_4.length) return CORNERS_4[i];
  if (n === LETTER_TARGETS.length) return LETTER_TARGETS[i];
  // Any other word: alternate top / bottom rows, spread across the width.
  const x = n === 1 ? 0.5 : 0.12 + (0.76 * i) / (n - 1);
  return [x, i % 2 === 0 ? 0.2 : 0.85];
}

/*
 * Scroll timeline of the pinned screen (0 → 1):
 *   0.03–0.28  letters part and drift to the corners
 *   0.24–0.32  tagline fades in, 0.40–0.47 fades out
 *   0.45–0.55  the curved photo strip rises in between the letters
 *   0.55–1.00  the strip stays; scrolling pushes it along, then the page moves on
 */
const SPREAD: [number, number] = [0.03, 0.28];
const END_SCALE = 0.5; // letter size once parted
const EDGE_PAD = 22; // px between the menu bar / screen bottom and the letter rows
const ROW_GAP = 16; // px between a letter row and the photo strip

function Letter({
  char,
  delta,
  progress,
}: {
  char: string;
  delta: { x: number; y: number };
  progress: MotionValue<number>;
}) {
  const x = useTransform(progress, SPREAD, [0, delta.x]);
  const y = useTransform(progress, SPREAD, [0, delta.y]);
  const scale = useTransform(progress, SPREAD, [1, END_SCALE]);
  return (
    <motion.span
      data-letter
      className="inline-block will-change-transform"
      style={{ x, y, scale }}
    >
      {char}
    </motion.span>
  );
}

function StatementWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

export function AboutCinema({
  cover,
  coverAlt,
  word,
  subtitle,
  label,
  tagline,
  statement,
  photos,
  onOpen,
  stripSwitch,
  stripHint,
}: {
  cover: string;
  coverAlt: string;
  word: string;
  /** Small line under the word (e.g. "Photographz"); fades away as the letters part. */
  subtitle: string;
  label: string;
  tagline: string;
  statement: string;
  /** Photos for the curved strip that appears after the tagline. */
  photos: PhotoItem[];
  onOpen: (index: number) => void;
  stripSwitch: string;
  stripHint: string;
}) {
  const reduce = useReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const letters = Array.from(word);
  const [deltas, setDeltas] = useState(() => letters.map(() => ({ x: 0, y: 0 })));

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: statementProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.85", "end 0.55"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  // While the visitor hasn't scrolled yet, the title gently bounces to invite a scroll.
  const [atRest, setAtRest] = useState(true);
  useMotionValueEvent(scrollYProgress, "change", (p) => setAtRest(p < 0.005));
  const subtitleOpacity = useTransform(scrollYProgress, [0.02, 0.1], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0.02, 0.1], [0, 14]);
  const taglineOpacity = useTransform(scrollYProgress, [0.24, 0.32, 0.4, 0.47], [0, 1, 1, 0]);
  const taglineY = useTransform(scrollYProgress, [0.24, 0.32, 0.4, 0.47], [16, 0, 0, -16]);
  const stripOpacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
  const stripY = useTransform(scrollYProgress, [0.45, 0.55], [48, 0]);
  const stripPointer = useTransform(scrollYProgress, (p) => (p > 0.5 ? "auto" : "none"));
  const coverOpacity = useTransform(scrollYProgress, [0.45, 0.55], [1, 0.35]);

  /*
   * Lay the pinned screen out from real measurements, top to bottom:
   *   menu bar | top letter row (+ "About us" in the middle) | photo strip |
   *   bottom letter row (+ "Change curve" in the middle)
   * so nothing overlaps on any screen size.
   */
  const [frame, setFrame] = useState({ topRow: 0, bottomRow: 0, stripTop: 0, stripHeight: 0, navH: 0 });
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduce) return;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const navH = document.querySelector("header")?.getBoundingClientRect().height ?? 64;
      const spans = Array.from(stage.querySelectorAll<HTMLElement>("[data-letter]"));
      const letterH = Math.max(0, ...spans.map((el) => el.offsetHeight)) * END_SCALE;
      const topRow = navH + EDGE_PAD + letterH / 2;
      const bottomRow = s.height - EDGE_PAD - letterH / 2;
      const stripTop = topRow + letterH / 2 + ROW_GAP;
      const stripHeight = Math.max(120, bottomRow - letterH / 2 - ROW_GAP - stripTop);
      setFrame({ topRow, bottomRow, stripTop, stripHeight, navH });

      setDeltas(
        spans.map((el, i) => {
          // offsetLeft/Top ignore the current transform, so this is the resting spot.
          const cx = el.offsetLeft + el.offsetWidth / 2 + (el.offsetParent as HTMLElement).offsetLeft;
          const cy = el.offsetTop + el.offsetHeight / 2 + (el.offsetParent as HTMLElement).offsetTop;
          const [fx, fy] = targetFor(i, spans.length);
          return { x: s.width * fx - cx, y: (fy < 0.5 ? topRow : bottomRow) - cy };
        })
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [reduce, word]);

  const measured = frame.stripHeight > 0;
  const bracketTop = measured ? frame.navH + 14 : undefined;

  const words = statement.split(/\s+/).filter(Boolean);

  return (
    <div className="bg-[#0b0b0b] text-white">
      {/* Pinned photo + splitting word */}
      <div ref={pinRef} className={reduce ? "relative" : "relative h-[240svh] md:h-[420svh]"}>
        <div
          ref={stageRef}
          className="sticky top-0 h-[100svh] overflow-hidden"
        >
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { scale: imageScale, opacity: coverOpacity }}
          >
            <Image
              src={cover}
              alt={coverAlt}
              fill
              sizes="100vw"
              className="object-cover grayscale"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[#0b0908]/65" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

          {/* Thin corner brackets */}
          <span aria-hidden className="absolute left-5 top-[72px] h-7 w-7 border-l border-t border-white/45 sm:left-8" style={{ top: bracketTop }} />
          <span aria-hidden className="absolute right-5 top-[72px] h-7 w-7 border-r border-t border-white/45 sm:right-8" style={{ top: bracketTop }} />
          <span aria-hidden className="absolute bottom-6 left-5 h-7 w-7 border-b border-l border-white/45 sm:left-8" />
          <span aria-hidden className="absolute bottom-6 right-5 h-7 w-7 border-b border-r border-white/45 sm:right-8" />

          <p
            className="mono-label absolute left-1/2 top-[80px] z-[4] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap !text-white/70 before:!bg-white/40"
            style={measured ? { top: frame.topRow } : undefined}
          >
            {label}
          </p>

          {/* The word (kept above the photo strip, but never blocks dragging it) */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-[3] flex flex-col items-center justify-center"
            animate={
              reduce
                ? undefined
                : atRest
                  ? { y: [0, -18, 0, -7, 0] }
                  : { y: 0 }
            }
            transition={
              atRest
                ? {
                    duration: 1.5,
                    times: [0, 0.32, 0.6, 0.8, 1],
                    ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
                    repeat: Infinity,
                    repeatDelay: 1.3,
                    delay: 0.8,
                  }
                : { duration: 0.35, ease: "easeOut" }
            }
          >
            <h2
              aria-label={`${word} ${subtitle}`}
              className="select-none font-[family-name:var(--font-serif)] text-[clamp(76px,15vw,240px)] font-light leading-none tracking-[0.04em]"
            >
              {letters.map((ch, i) =>
                reduce ? (
                  <span key={i} aria-hidden>
                    {ch}
                  </span>
                ) : (
                  <Letter key={i} char={ch} delta={deltas[i]} progress={scrollYProgress} />
                )
              )}
            </h2>
            <motion.p
              aria-hidden
              className="mt-3 pl-[0.6em] text-[clamp(12px,1.25vw,18px)] font-light uppercase tracking-[0.6em] text-white/80"
              style={reduce ? undefined : { opacity: subtitleOpacity, y: subtitleY }}
            >
              {subtitle}
            </motion.p>
          </motion.div>

          {/* Tagline appears once the letters have parted */}
          {!reduce && (
          <motion.p
            className="absolute inset-x-0 top-1/2 mx-auto max-w-md -translate-y-1/2 px-8 text-center text-[15px] leading-relaxed tracking-wide text-white/80 sm:text-[17px]"
            style={reduce ? undefined : { opacity: taglineOpacity, y: taglineY }}
          >
            {tagline}
          </motion.p>
          )}

          {/* The curved photo strip, framed by the letters */}
          <motion.div
            className="absolute inset-x-0 top-[29%] z-[2] h-[46%]"
            style={{
              ...(measured ? { top: frame.stripTop, height: frame.stripHeight } : {}),
              ...(reduce ? {} : { opacity: stripOpacity, y: stripY, pointerEvents: stripPointer }),
            }}
          >
            <CurvedStrip
              photos={photos}
              onOpen={onOpen}
              switchLabel={stripSwitch}
              dragHint={stripHint}
              fill
              cardScale={0.94}
              dark
              controlsStyle={
                measured
                  ? { top: frame.bottomRow - frame.stripTop, transform: "translateY(-50%)" }
                  : undefined
              }
            />
          </motion.div>

        </div>
      </div>

      {/* Statement that lights up word by word */}
      <div id="about-statement" className="container-apple py-[110px] md:py-[160px]">
        <p
          ref={statementRef}
          className="mx-auto max-w-5xl text-center font-[family-name:var(--font-serif)] text-[clamp(28px,4.2vw,60px)] font-light uppercase leading-[1.12] tracking-[0.01em]"
        >
          {reduce
            ? statement
            : words.map((w, i) => (
                <StatementWord
                  key={i}
                  word={w}
                  progress={statementProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>
      </div>
    </div>
  );
}

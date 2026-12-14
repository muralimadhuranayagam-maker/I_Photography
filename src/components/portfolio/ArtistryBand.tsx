"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

/**
 * Dark full-width photo band with a large serif line ("The Artistry · of · Real Moments").
 * As the band scrolls into view each part sharpens from a soft, widely spaced blur,
 * with a faint "echo" of the text that fades away — like the reference video.
 */

function BandWord({
  text,
  progress,
  range,
  className,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const blur = useTransform(progress, range, [18, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  const opacity = useTransform(progress, range, [0.12, 1]);
  const letterSpacing = useTransform(progress, range, ["0.32em", "0.01em"]);
  const y = useTransform(progress, range, [36, 0]);
  const echoOpacity = useTransform(progress, [range[0], range[1]], [0.35, 0]);
  const echoY = useTransform(progress, range, ["0.32em", "0.12em"]);

  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      <motion.span
        aria-hidden
        className="absolute inset-0 blur-[2px]"
        style={{ opacity: echoOpacity, y: echoY, letterSpacing }}
      >
        {text}
      </motion.span>
      <motion.span className="relative inline-block" style={{ filter, opacity, letterSpacing, y }}>
        {text}
      </motion.span>
    </span>
  );
}

export function ArtistryBand({
  image,
  index,
  label,
  lead,
  mid,
  end,
}: {
  image: string;
  index: string;
  label: string;
  lead: string;
  mid: string;
  end: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "center 0.45"],
  });
  const { scrollYProgress: passProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(passProgress, [0, 1], ["-6%", "6%"]);

  const words = (
    <>
      <span className="self-start">{lead}</span>
      <span className="self-center">{mid}</span>
      <span className="self-end sm:text-right">{end}</span>
    </>
  );

  return (
    <div
      ref={ref}
      className="relative flex min-h-[560px] items-end overflow-hidden bg-[#0b0b0b] text-white h-[88svh]"
    >
      <motion.div className="absolute -inset-y-[8%] inset-x-0" style={reduce ? undefined : { y: imageY }}>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover grayscale" />
      </motion.div>
      <div className="absolute inset-0 bg-[#0b0908]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

      <p className="mono-label absolute left-5 top-8 !text-white/70 before:!bg-white/40 sm:left-8 sm:top-10">
        {index}
        <span className="mx-2.5 opacity-40">/</span>
        {label}
      </p>

      <h2 className="container-apple relative flex w-full flex-col gap-1 pb-[12svh] font-[family-name:var(--font-serif)] text-[clamp(42px,5.4vw,88px)] font-light leading-[0.98] sm:flex-row sm:items-end sm:justify-between">
        {reduce ? (
          words
        ) : (
          <>
            <BandWord text={lead} progress={scrollYProgress} range={[0, 0.6]} className="self-start" />
            <BandWord text={mid} progress={scrollYProgress} range={[0.2, 0.8]} className="self-center italic" />
            <BandWord text={end} progress={scrollYProgress} range={[0.35, 1]} className="self-end" />
          </>
        )}
      </h2>
    </div>
  );
}

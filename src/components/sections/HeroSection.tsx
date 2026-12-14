"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotionValueEvent, useScroll } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Star,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GimbalSequenceCanvas } from "@/components/demos/GimbalSequenceCanvas";
import type { HeroSlide } from "@/lib/types";
import { cn } from "@/lib/utils";

const TURNTABLE_FRAMES = [
  "/demos/turntable/frame-1.png",
  "/demos/turntable/frame-2.png",
  "/demos/turntable/frame-3.png",
  "/demos/turntable/frame-4.png",
];

interface HeroSectionProps {
  slides: HeroSlide[];
  stats: {
    weddingsCount: string;
    yearsCount: string;
    ratingScore: string;
  };
}

export function HeroSection({ slides, stats }: HeroSectionProps) {
  const t = useTranslations("hero");
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [scrollVal, setScrollVal] = useState(0);
  const [ambientSlide, setAmbientSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollVal(latest);
  });

  // Gentle auto-advance while resting at the top before scrolling
  useEffect(() => {
    if (paused || slides.length <= 1 || scrollVal > 0.03) return;
    const timer = setInterval(() => {
      setAmbientSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length, scrollVal]);

  const totalSlides = Math.max(1, slides.length);
  const isScrollDriven = scrollVal > 0.03;
  const continuousPos = isScrollDriven
    ? scrollVal * (totalSlides - 1)
    : ambientSlide;
  const activeSlideIdx = Math.min(
    totalSlides - 1,
    Math.max(0, Math.round(continuousPos))
  );

  const jumpToSlide = (targetIdx: number) => {
    const wrapped = (targetIdx + totalSlides) % totalSlides;
    setAmbientSlide(wrapped);

    const el = containerRef.current;
    if (!el || totalSlides <= 1) return;
    if (scrollVal > 0.03) {
      const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);
      const targetProgress = wrapped / (totalSlides - 1);
      const targetY = el.offsetTop + targetProgress * scrollableDistance;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[260vh] md:h-[290vh] w-full bg-black text-white"
    >
      {/* Full-Screen Pinned 100svh Viewport */}
      <div className="sticky top-[52px] flex h-[calc(100svh-52px)] min-h-[600px] w-full flex-col justify-between overflow-hidden">
        {/* 1. Full-Bleed Scroll-Synced Background Slideshow */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, idx) => {
            const distance = Math.abs(continuousPos - idx);
            const opacity = isScrollDriven
              ? Math.max(0, 1 - distance * 1.15)
              : idx === ambientSlide
                ? 1
                : 0;
            const scale = isScrollDriven
              ? 1.04 + (continuousPos - idx) * 0.04
              : idx === ambientSlide
                ? 1.03
                : 1.08;

            return (
              <div
                key={`${slide.image.url}-${idx}`}
                style={{
                  opacity,
                  transform: `scale(${Math.max(1, scale).toFixed(3)})`,
                }}
                className={cn(
                  "absolute inset-0 will-change-[opacity,transform]",
                  !isScrollDriven && "transition-all duration-1000 ease-out"
                )}
              >
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt || "IRAI Photographz"}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            );
          })}

          {/* Bottom-left & overall soft cinematic gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/40 to-black/25"
          />
        </div>

        {/* 2. Centered Transparent DJI Gimbal + DSLR Sequence */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center -translate-y-8 sm:translate-y-0"
        >
          <div className="h-[46vh] sm:h-[64vh] md:h-[74vh] w-full max-w-[920px]">
            <GimbalSequenceCanvas
              frames={TURNTABLE_FRAMES}
              scrollProgress={scrollVal}
              transparentStage
            />
          </div>
        </div>

        {/* Top Spacer */}
        <div className="relative z-10 h-3 sm:h-6" />

        {/* 3. Foreground Apple Typography & Liquid Glass CTAs */}
        <div className="container-apple relative z-10 my-auto py-6 sm:py-10">
          <div className="max-w-xl space-y-3.5 sm:space-y-4">
            <p className="eyebrow-gold !text-[#e9cf94]">{t("eyebrow")}</p>

            <div className="space-y-0.5">
              <h1 className="headline-display font-wordmark tracking-tight text-white drop-shadow-md">
                {t("brandMain")}
              </h1>
              <p className="text-[24px] sm:text-[36px] font-medium leading-tight tracking-tight text-white/80 drop-shadow">
                {t("brandSub")}
              </p>
            </div>

            <p className="text-[20px] sm:text-[28px] font-semibold leading-tight tracking-tight text-white drop-shadow">
              {t("tagline")}
            </p>

            <p className="max-w-[520px] text-[15px] sm:text-[17px] leading-[1.48] text-white/85 drop-shadow">
              {t("body")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GlassButton
                variant="gloss-gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
                asChild
              >
                <a href="#portfolio">{t("exploreCta")}</a>
              </GlassButton>

              <GlassButton variant="glass" size="lg" asChild>
                <a href="#contact">{t("bookCta")}</a>
              </GlassButton>

              <Link
                href="/portfolio"
                className="px-2 py-2 text-[15px] font-medium text-white/90 hover:text-white hover:underline whitespace-nowrap"
              >
                {t("collectionsCta")}
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Bottom Controls + Stats Card + Scroll Indicator */}
        <div className="container-apple relative z-10 pb-5 sm:pb-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            {/* Bottom-left: Glass slideshow control pill */}
            <div className="glass-btn glass-btn-glass h-[40px] w-fit px-3 gap-2">
              <button
                type="button"
                onClick={() => jumpToSlide(activeSlideIdx - 1)}
                aria-label={t("prevSlide")}
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 px-1">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300 cursor-pointer",
                      idx === activeSlideIdx
                        ? "w-5 bg-[#e9cf94]"
                        : "w-2 bg-white/45 hover:bg-white/75"
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => jumpToSlide(activeSlideIdx + 1)}
                aria-label={t("nextSlide")}
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <span className="h-4 w-px bg-white/25 mx-0.5" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? t("playSlideshow") : t("pauseSlideshow")}
                className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Bottom-right: Glass stats card (safe clearance from Floating WhatsApp) */}
            <div className="md:mr-16 rounded-[18px] border border-white/25 bg-black/40 px-4 sm:px-5 py-3 backdrop-blur-xl backdrop-saturate-[180%] shadow-xl w-fit">
              <div className="grid grid-cols-3 divide-x divide-white/20 text-center">
                <div className="px-3 sm:px-4">
                  <p className="text-[18px] sm:text-[22px] font-bold leading-none text-white">
                    {stats.weddingsCount}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/70">
                    {t("statWeddings")}
                  </p>
                </div>
                <div className="px-3 sm:px-4">
                  <p className="text-[18px] sm:text-[22px] font-bold leading-none text-white">
                    {stats.yearsCount}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/70">
                    {t("statYears")}
                  </p>
                </div>
                <div className="px-3 sm:px-4">
                  <p className="inline-flex items-center gap-1 text-[18px] sm:text-[22px] font-bold leading-none text-white">
                    <span>{stats.ratingScore}</span>
                    <Star className="h-3.5 w-3.5 fill-[#e9cf94] text-[#e9cf94]" />
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-white/70">
                    {t("statRated")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Centered subtle Scroll indicator */}
          <div className="mt-3 flex justify-center">
            <a
              href="#about"
              className="inline-flex flex-col items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-white/60 hover:text-white"
            >
              <span>{t("scroll")}</span>
              <span className="h-3.5 w-px bg-white/40" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

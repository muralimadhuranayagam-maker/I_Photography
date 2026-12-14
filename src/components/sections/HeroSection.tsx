"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import type { HeroSlide } from "@/lib/types";
import { cn } from "@/lib/utils";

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
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-black text-white"
    >
      {/* Background Ken Burns Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          {slides.map((slide, idx) =>
            idx === current ? (
              <motion.div
                key={`${slide.image.url}-${idx}`}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.1, ease: "easeInOut" },
                  scale: { duration: 8, ease: "easeOut" },
                }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt || "IRAI Photographz"}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
        {/* Bottom-left soft dark cinematic gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/45 to-black/25"
        />
      </div>

      {/* Top spacer */}
      <div className="relative z-10 h-6 sm:h-10" />

      {/* Main Content */}
      <div className="container-apple relative z-10 my-auto py-12">
        <div className="max-w-2xl space-y-5">
          <p className="eyebrow-gold !text-[#e9cf94]">{t("eyebrow")}</p>

          <div className="space-y-1">
            <h1 className="headline-display font-wordmark tracking-tight text-white">
              {t("brandMain")}
            </h1>
            <p className="text-[28px] sm:text-[40px] font-medium leading-tight tracking-tight text-white/75">
              {t("brandSub")}
            </p>
          </div>

          <p className="text-[24px] sm:text-[32px] font-semibold leading-tight tracking-tight text-white">
            {t("tagline")}
          </p>

          <p className="max-w-[560px] text-[16px] sm:text-[17px] leading-[1.5] text-white/85">
            {t("body")}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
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

      {/* Bottom Controls + Stats Card */}
      <div className="container-apple relative z-10 pb-8 sm:pb-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Bottom-left: Glass slideshow control pill */}
          <div className="glass-btn glass-btn-glass h-[42px] w-fit px-3 gap-2">
            <button
              type="button"
              onClick={goPrev}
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
                  onClick={() => setCurrent(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 cursor-pointer",
                    idx === current ? "w-5 bg-[#e9cf94]" : "w-2 bg-white/45 hover:bg-white/75"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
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

          {/* Bottom-right: Glass stats card (with safe right padding on desktop so floating WhatsApp never overlaps) */}
          <div className="md:mr-16 rounded-[18px] border border-white/25 bg-black/35 px-5 py-3.5 backdrop-blur-xl backdrop-saturate-[180%] shadow-xl">
            <div className="grid grid-cols-3 divide-x divide-white/20 text-center">
              <div className="px-3 sm:px-5">
                <p className="text-[20px] sm:text-[24px] font-bold leading-none text-white">
                  {stats.weddingsCount}
                </p>
                <p className="mt-1 text-[11px] font-medium text-white/70">
                  {t("statWeddings")}
                </p>
              </div>
              <div className="px-3 sm:px-5">
                <p className="text-[20px] sm:text-[24px] font-bold leading-none text-white">
                  {stats.yearsCount}
                </p>
                <p className="mt-1 text-[11px] font-medium text-white/70">
                  {t("statYears")}
                </p>
              </div>
              <div className="px-3 sm:px-5">
                <p className="inline-flex items-center gap-1 text-[20px] sm:text-[24px] font-bold leading-none text-white">
                  <span>{stats.ratingScore}</span>
                  <Star className="h-4 w-4 fill-[#e9cf94] text-[#e9cf94]" />
                </p>
                <p className="mt-1 text-[11px] font-medium text-white/70">
                  {t("statRated")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Centered subtle Scroll indicator */}
        <div className="mt-5 flex justify-center">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-white/60 hover:text-white"
          >
            <span>{t("scroll")}</span>
            <span className="h-4 w-px bg-white/40" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

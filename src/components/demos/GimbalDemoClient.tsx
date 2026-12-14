"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Camera, Cpu, Film } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GimbalSequenceCanvas } from "@/components/demos/GimbalSequenceCanvas";
import { cn } from "@/lib/utils";

const GimbalThreeCanvas = dynamic(
  () =>
    import("@/components/demos/GimbalThreeCanvas").then(
      (mod) => mod.GimbalThreeCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-white/70">
        Initializing 3D WebGL Rig...
      </div>
    ),
  }
);

const TURNTABLE_FRAMES = [
  "/demos/turntable/frame-1.png",
  "/demos/turntable/frame-2.png",
  "/demos/turntable/frame-3.png",
  "/demos/turntable/frame-4.png",
];

const SCROLL_STORY_BACKDROPS = [
  {
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80",
    chapter: "01 · MAHABALIPURAM SUNSET",
    headline: "Raw emotion under golden skies.",
  },
  {
    url: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1?auto=format&fit=crop&w=1920&q=80",
    chapter: "02 · KUMBAKONAM MUHURTHAM",
    headline: "Sacred chants & temple silks.",
  },
  {
    url: "https://images.unsplash.com/photo-1739815256285-1764538c89f3?auto=format&fit=crop&w=1920&q=80",
    chapter: "03 · BANGALORE HALDI",
    headline: "Marigolds, turmeric & laughter.",
  },
  {
    url: "https://images.unsplash.com/photo-1781077126479-437220427c93?auto=format&fit=crop&w=1920&q=80",
    chapter: "04 · CHENNAI BRIDAL FINE-ART",
    headline: "Ordinary stays out.",
  },
];

function FullScreenGimbalStage({ mode }: { mode: "three" | "sequence" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [scrollVal, setScrollVal] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (manualOverride === null) {
      setScrollVal(latest);
    }
  });

  const activeProgress = manualOverride !== null ? manualOverride : scrollVal;
  const lockT = Math.min(1, activeProgress / 0.72);
  const angleDisplay = Math.round(-125 * (1 - lockT));

  // Map scroll progress (0..1) smoothly across the 4 full-screen background wedding photos
  const totalPhotos = SCROLL_STORY_BACKDROPS.length;
  const photoPosition = activeProgress * (totalPhotos - 1);
  const activePhotoIdx = Math.min(
    totalPhotos - 1,
    Math.round(photoPosition)
  );
  const activeChapter = SCROLL_STORY_BACKDROPS[activePhotoIdx];

  return (
    <section
      ref={containerRef}
      className="relative h-[320vh] w-full bg-black text-white"
    >
      {/* Full-Screen Pinned 100vw x 100vh Viewport */}
      <div className="sticky top-[52px] h-[calc(100vh-52px)] w-full overflow-hidden">
        {/* 1. FULL-SCREEN LEFT-TO-RIGHT SCROLL-SYNCED WEDDING PHOTOS */}
        <div className="absolute inset-0 z-0">
          {SCROLL_STORY_BACKDROPS.map((item, idx) => {
            const distance = Math.abs(photoPosition - idx);
            const opacity = Math.max(0, 1 - distance * 1.15);
            const scale = 1.04 + (photoPosition - idx) * 0.04;
            return (
              <div
                key={item.url}
                style={{
                  opacity,
                  transform: `scale(${Math.max(1, scale).toFixed(3)})`,
                }}
                className="absolute inset-0 will-change-[opacity,transform]"
              >
                <Image
                  src={item.url}
                  alt={item.chapter}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            );
          })}

          {/* Dark cinematic contrast veil across full screen so centered gimbal & Apple copy pop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/80"
          />
        </div>

        {/* 2. CENTERED FULL-SCREEN FIXED CAMERA + GIMBAL OVERLAY */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="h-[72vh] w-full max-w-[920px] pointer-events-auto">
            {mode === "three" ? (
              <GimbalThreeCanvas scrollProgress={activeProgress} />
            ) : (
              <GimbalSequenceCanvas
                frames={TURNTABLE_FRAMES}
                scrollProgress={activeProgress}
                transparentStage
              />
            )}
          </div>
        </div>

        {/* 3. FOREGROUND APPLE TYPOGRAPHY & STORY CHAPTER OVERLAYS */}
        <div className="container-apple relative z-20 flex h-full flex-col justify-between py-6 sm:py-9 pointer-events-none">
          {/* Top Row: Brand & Dynamic Chapter Counter */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="eyebrow-gold !text-[#e9cf94]">
                Chennai · South India · Worldwide
              </p>
              <h1 className="text-[40px] sm:text-[64px] font-wordmark font-bold leading-none tracking-tight text-white drop-shadow-md">
                IRAI{" "}
                <span className="font-sans text-[20px] sm:text-[28px] font-medium text-white/75">
                  Photographz
                </span>
              </h1>
            </div>

            {/* Live Chapter + Gimbal Angle Pill */}
            <div className="rounded-2xl border border-white/20 bg-black/45 px-4 py-2.5 backdrop-blur-xl text-right shadow-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#e9cf94]">
                {activeChapter.chapter}
              </p>
              <p className="mt-0.5 font-mono text-[12px] text-white/80">
                Gimbal Pan:{" "}
                {angleDisplay === 0 ? "0° LOCKED FRONT" : `${angleDisplay}°`}
              </p>
            </div>
          </div>

          {/* Bottom Row: Dynamic Story Headline + Liquid Glass CTAs + Scroll Scrubber */}
          <div className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1.5 max-w-lg">
                <p className="text-[22px] sm:text-[32px] font-semibold leading-tight tracking-tight text-white drop-shadow-md">
                  {activeChapter.headline}
                </p>
                <p className="text-[13px] sm:text-[14px] text-white/80">
                  {mode === "three"
                    ? "Option 1: Transparent 3D WebGL Gimbal floating directly over scroll-synced photos."
                    : "Option 2: Transparent PNG cutouts of the DJI RS4 + Sony DSLR floating cleanly over scroll-synced photos."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
                <GlassButton
                  variant="gloss-gold"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" />}
                  asChild
                >
                  <Link href="/#portfolio">Explore portfolio</Link>
                </GlassButton>
                <GlassButton variant="glass" size="md" asChild>
                  <Link href="/#booking">Book your date</Link>
                </GlassButton>
              </div>
            </div>

            {/* Interactive Scroll / Scrub Control Bar */}
            <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-black/50 px-4 py-2.5 backdrop-blur-xl">
              <div className="flex items-center gap-3 flex-1 min-w-[220px]">
                <span className="text-xs font-medium text-white/80 whitespace-nowrap">
                  Scroll or Scrub (0% → 100%):
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(activeProgress * 100)}
                  onChange={(e) =>
                    setManualOverride(Number(e.target.value) / 100)
                  }
                  className="w-full max-w-xs accent-[#c9a45a] cursor-pointer"
                />
                <span className="font-mono text-xs text-[#e9cf94] w-10">
                  {Math.round(activeProgress * 100)}%
                </span>
              </div>

              {/* Photo progress dots */}
              <div className="flex items-center gap-2">
                {SCROLL_STORY_BACKDROPS.map((b, i) => (
                  <button
                    key={b.chapter}
                    type="button"
                    onClick={() =>
                      setManualOverride(i / (SCROLL_STORY_BACKDROPS.length - 1))
                    }
                    className={cn(
                      "h-2 rounded-full transition-all cursor-pointer",
                      i === activePhotoIdx
                        ? "w-6 bg-[#e9cf94]"
                        : "w-2 bg-white/40 hover:bg-white/75"
                    )}
                    aria-label={b.chapter}
                  />
                ))}
                {manualOverride !== null && (
                  <button
                    type="button"
                    onClick={() => setManualOverride(null)}
                    className="ml-2 rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium text-white hover:bg-white/15 cursor-pointer"
                  >
                    Sync to Scroll
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GimbalDemoClient() {
  const [selectedTab, setSelectedTab] = useState<"option1" | "option2">(
    "option2"
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Sticky Top Mode Switcher */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="container-apple flex min-h-[52px] flex-wrap items-center justify-between gap-3 py-2">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-wordmark text-xl font-semibold text-white">
              IRAI
            </span>
            <span className="hidden sm:inline text-xs text-white/60">
              Full-Screen Gimbal + Background Sync Prototype
            </span>
          </Link>

          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setSelectedTab("option1")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedTab === "option1"
                  ? "bg-white text-[#1d1d1f]"
                  : "text-white/75 hover:text-white"
              )}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Option 1: Transparent 3D WebGL</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedTab("option2")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedTab === "option2"
                  ? "bg-white text-[#1d1d1f]"
                  : "text-white/75 hover:text-white"
              )}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Option 2: Sequence Overlay</span>
            </button>
          </div>

          <GlassButton variant="glass" size="sm" asChild>
            <Link href="/">Back to Home</Link>
          </GlassButton>
        </div>
      </header>

      <motion.div
        key={selectedTab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <FullScreenGimbalStage
          mode={selectedTab === "option1" ? "three" : "sequence"}
        />
      </motion.div>

      {/* Release into Light Apple Section */}
      <section className="bg-[#f5f5f7] py-24 text-[#1d1d1f]">
        <div className="container-apple space-y-5 text-center max-w-3xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f4ecdd] text-[#a8813f]">
            <Camera className="h-6 w-6" />
          </div>
          <p className="eyebrow-gold">Our Philosophy</p>
          <h2 className="headline-section">
            <strong>The art of not being ordinary.</strong>{" "}
            <span className="text-[#6e6e73]">
              Weddings are not staged photo-ops.
            </span>
          </h2>
          <p className="text-[16px] text-[#6e6e73]">
            Notice how naturally the full-screen wedding backgrounds transition
            right into the calm Apple UI below once the gimbal finishes locking
            forward!
          </p>
        </div>
      </section>
    </div>
  );
}

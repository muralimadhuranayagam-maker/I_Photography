"use client";

import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Share2,
  Sparkles,
} from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CORE_COLORS = [
  { name: "--bg", hex: "#f5f5f7", label: "Page background" },
  { name: "--surface", hex: "#ffffff", label: "Cards, nav, form" },
  { name: "--ink", hex: "#1d1d1f", label: "Headlines, body, primary" },
  { name: "--muted", hex: "#6e6e73", label: "Second half of titles" },
  { name: "--subtle", hex: "#86868b", label: "Captions, footer" },
  { name: "--hairline", hex: "#d2d2d7", label: "Dividers, borders" },
  { name: "--link", hex: "#0066cc", label: "Text links" },
  { name: "--gold", hex: "#a8813f", label: "IRAI brand accent" },
  { name: "--gold-soft", hex: "#f4ecdd", label: "Tinted card bg" },
  { name: "--night", hex: "#000000", label: "Cinematic dark bands" },
  { name: "--whatsapp", hex: "#25d366", label: "WhatsApp only" },
];

const CAROUSEL_TINTS = [
  { name: "Blush", hex: "#f6dde3" },
  { name: "Sky", hex: "#d6e6f5" },
  { name: "Lavender", hex: "#e3dcf5" },
  { name: "Sage", hex: "#dcebe0" },
  { name: "Sand", hex: "#f4ecdd" },
];

export default function StyleguidePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-[52px] border-b border-[var(--hairline)]/60 bg-white/75 backdrop-blur-xl backdrop-saturate-[180%]">
        <div className="container-apple flex h-full items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2 min-w-0">
            <span className="font-wordmark text-xl font-semibold tracking-tight text-[var(--ink)] shrink-0">
              IRAI
            </span>
            <span className="hidden sm:inline truncate text-[13px] font-medium text-[var(--muted)]">
              Design System &amp; Liquid Glass Styleguide
            </span>
          </Link>
          <GlassButton variant="gloss-ink" size="sm" asChild>
            <Link href="/">Back to home</Link>
          </GlassButton>
        </div>
      </header>

      <div className="container-apple space-y-20 pt-14">
        {/* Intro */}
        <SectionHeader
          eyebrow="Phase 2 · Design System"
          titlePrimary="Apple UI."
          titleMuted="With Liquid Glass craftsmanship."
          description="Every token, typographic scale, card elevation, and glossy glass button variant tested across light, dark, and photographic surfaces."
        />

        {/* 1. Button Variants on LIGHT */}
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="eyebrow-gold">01 · Surface Contrast</p>
            <h3 className="headline-card text-[var(--ink)]">
              On Light Background (#f5f5f7 / #ffffff)
            </h3>
          </div>

          <div className="card-apple p-8 md:p-10 space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <GlassButton
                variant="gloss-ink"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Book your date
              </GlassButton>
              <GlassButton
                variant="gloss-gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Reserve your date
              </GlassButton>
              <GlassButton
                variant="gloss-whatsapp"
                size="lg"
                icon={<MessageCircle className="h-4 w-4" />}
                iconPosition="left"
              >
                Chat on WhatsApp
              </GlassButton>
              <GlassButton
                variant="glass-dark"
                size="lg"
                icon={<Play className="h-4 w-4" />}
                iconPosition="left"
              >
                Play cinematic slideshow
              </GlassButton>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-[var(--hairline)]/60 pt-6">
              <span className="text-xs font-medium text-[var(--subtle)] mr-2">
                Sizes (sm / md / lg):
              </span>
              <GlassButton variant="gloss-ink" size="sm">
                Book your date (sm)
              </GlassButton>
              <GlassButton variant="gloss-ink" size="md">
                Book your date (md)
              </GlassButton>
              <GlassButton variant="gloss-ink" size="lg">
                Book your date (lg)
              </GlassButton>
              <GlassButton variant="glass-dark" size="sm">
                All works 59
              </GlassButton>
              <GlassButton variant="glass-dark" size="md">
                Load more ↓
              </GlassButton>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--hairline)]/60 pt-6">
              <span className="text-xs font-medium text-[var(--subtle)] mr-2">
                GlassIconButton:
              </span>
              <GlassIconButton variant="glass-dark" size="sm" aria-label="Previous">
                <ChevronLeft className="h-4 w-4" />
              </GlassIconButton>
              <GlassIconButton variant="glass-dark" size="md" aria-label="Next">
                <ChevronRight className="h-5 w-5" />
              </GlassIconButton>
              <GlassIconButton variant="glass-dark" size="md" aria-label="Favorite">
                <Heart className="h-4 w-4" />
              </GlassIconButton>
              <GlassIconButton variant="glass-dark" size="md" aria-label="Share">
                <Share2 className="h-4 w-4" />
              </GlassIconButton>
              <GlassIconButton variant="gloss-whatsapp" size="md" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </GlassIconButton>
              <GlassIconButton variant="gloss-whatsapp" size="lg" aria-label="WhatsApp Floating">
                <MessageCircle className="h-6 w-6" />
              </GlassIconButton>
            </div>
          </div>
        </section>

        {/* 2. Button Variants on DARK */}
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="eyebrow-gold">02 · Dark Cinematic Surface</p>
            <h3 className="headline-card text-[var(--ink)]">
              On Dark Background (#000000 / #1d1d1f)
            </h3>
          </div>

          <div className="rounded-[22px] bg-[#0a0a0c] p-8 md:p-12 text-white shadow-xl space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <GlassButton
                variant="gloss-gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Explore portfolio
              </GlassButton>
              <GlassButton variant="glass" size="lg">
                Book your date
              </GlassButton>
              <GlassButton
                variant="gloss-whatsapp"
                size="lg"
                icon={<MessageCircle className="h-4 w-4" />}
                iconPosition="left"
              >
                WhatsApp concierge
              </GlassButton>
              <GlassButton variant="glass" size="md">
                View collections ›
              </GlassButton>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <span className="text-xs font-medium text-white/50 mr-2">
                Slideshow &amp; Media Controls:
              </span>
              <GlassIconButton variant="glass" size="md" aria-label="Previous slide">
                <ChevronLeft className="h-5 w-5" />
              </GlassIconButton>
              <GlassIconButton variant="glass" size="md" aria-label="Pause slideshow">
                <Pause className="h-4 w-4" />
              </GlassIconButton>
              <GlassIconButton variant="glass" size="md" aria-label="Next slide">
                <ChevronRight className="h-5 w-5" />
              </GlassIconButton>
              <GlassIconButton variant="glass" size="md" aria-label="Save photo">
                <Heart className="h-4 w-4" />
              </GlassIconButton>
            </div>
          </div>
        </section>

        {/* 3. Button Variants on PHOTO */}
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="eyebrow-gold">03 · Photographic Refraction</p>
            <h3 className="headline-card text-[var(--ink)]">
              On Rich Wedding Photography Background
            </h3>
          </div>

          <div className="relative overflow-hidden rounded-[22px] min-h-[420px] flex flex-col justify-between p-8 md:p-12 text-white shadow-xl">
            {/* Warm golden-hour photo backdrop */}
            <Image
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80"
              alt="Indian wedding celebration warm golden light backdrop"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="eyebrow-gold !text-[#e9cf94]">
                Chennai · South India · Worldwide
              </span>
              <div className="flex items-center gap-2">
                <GlassIconButton variant="glass" size="md" aria-label="Favorite">
                  <Heart className="h-4 w-4" />
                </GlassIconButton>
                <GlassIconButton variant="glass" size="md" aria-label="Share">
                  <Share2 className="h-4 w-4" />
                </GlassIconButton>
              </div>
            </div>

            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="space-y-2">
                <h4 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Ordinary stays out.
                </h4>
                <p className="text-white/80 text-[17px]">
                  Notice how the frosted <code className="text-white">glass</code>{" "}
                  pills blur and refract the warm marigold and sunset tones behind them,
                  while <code className="text-white">gloss-gold</code> anchors the primary action.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <GlassButton
                  variant="gloss-gold"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore portfolio
                </GlassButton>
                <GlassButton variant="glass" size="lg">
                  Book your date
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="sm"
                  icon={<Sparkles className="h-3.5 w-3.5" />}
                  iconPosition="left"
                >
                  500+ Weddings
                </GlassButton>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Colour Palette */}
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="eyebrow-gold">04 · Colour System</p>
            <h3 className="headline-card text-[var(--ink)]">
              Core Tokens &amp; Carousel Card Tints
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {CORE_COLORS.map((c) => (
              <div key={c.name} className="card-apple flex flex-col overflow-hidden p-3 space-y-2.5">
                <div
                  className="h-16 w-full shrink-0 rounded-[14px] border border-black/5"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[var(--ink)]">{c.name}</p>
                  <p className="text-[11px] font-mono text-[var(--muted)]">{c.hex}</p>
                  <p className="text-[11px] leading-snug text-[var(--subtle)]">{c.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-2">
            {CAROUSEL_TINTS.map((t) => (
              <div
                key={t.name}
                className="rounded-[22px] p-5 border border-black/5"
                style={{ backgroundColor: t.hex }}
              >
                <p className="text-sm font-semibold text-[var(--ink)]">{t.name}</p>
                <p className="text-xs font-mono text-[var(--muted)]">{t.hex}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Typography & Cards & Inputs */}
        <section className="space-y-6">
          <div className="space-y-1">
            <p className="eyebrow-gold">05 · Typography, Cards &amp; Inputs</p>
            <h3 className="headline-card text-[var(--ink)]">
              Scale &amp; Bilingual Readiness (EN / தமிழ்)
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-apple p-8 space-y-5">
              <div>
                <p className="eyebrow-gold">Logo Wordmark (Only Serif)</p>
                <p className="font-wordmark text-4xl font-semibold tracking-tight text-[var(--ink)]">
                  IRAI <span className="font-sans text-lg font-medium text-[var(--muted)]">Photographz</span>
                </p>
              </div>
              <div>
                <p className="eyebrow-gold">Display (96px → 52px)</p>
                <p className="headline-display text-[var(--ink)]">IRAI</p>
              </div>
              <div>
                <p className="eyebrow-gold">Two-Tone Section Headline</p>
                <p className="headline-section text-[var(--ink)]">
                  <strong>The studio.</strong>{" "}
                  <span className="text-[var(--muted)]">Ordinary stays out.</span>
                </p>
              </div>
              <div lang="ta" className="pt-2 border-t border-[var(--hairline)]/60">
                <p className="eyebrow-gold">Tamil Font Stack (Noto Sans Tamil)</p>
                <p className="text-xl font-semibold text-[var(--ink)] mt-1">
                  சாதாரணத்தைத் தாண்டிய கலை.{" "}
                  <span className="text-[var(--muted)] font-normal">
                    உங்கள் புனிதத் தருணங்கள் காலத்தால் அழியாத காவியமாகின்றன.
                  </span>
                </p>
              </div>
            </div>

            <div className="card-apple p-8 space-y-5">
              <p className="eyebrow-gold">Apple-Style Form Inputs (48px / 12px radius)</p>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--muted)]">
                    Full name *
                  </label>
                  <input
                    type="text"
                    placeholder="Priya & Gautham"
                    className="input-apple w-full"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[var(--muted)]">
                    Event type *
                  </label>
                  <select className="input-apple w-full">
                    <option>Grand Wedding Coverage</option>
                    <option>Pre-Wedding &amp; Destination Stories</option>
                    <option>Haldi, Sangeet &amp; Vibrant Soirées</option>
                  </select>
                </div>
                <GlassButton variant="gloss-ink" size="lg" className="w-full">
                  Submit inquiry
                </GlassButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

"use client";

import React from "react";
import { ArrowRight, BookOpen, Heart, Palette, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassButton } from "@/components/ui/GlassButton";
import { StatTile } from "@/components/ui/StatTile";
import { Reveal } from "@/components/motion/Reveal";

const PILLAR_ICONS = [Heart, Palette, Sparkles, BookOpen];
const PILLAR_TINTS = ["#f6dde3", "#d6e6f5", "#f4ecdd", "#dcebe0"];

export function AboutSection() {
  const t = useTranslations("about");
  const pillars = t.raw("pillars") as Array<{
    num: string;
    title: string;
    desc: string;
  }>;
  const stats = t.raw("stats") as Array<{ value: string; label: string }>;

  return (
    <section id="about" className="section-pad bg-[var(--bg)]">
      <div className="container-apple space-y-12 md:space-y-16">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titlePrimary={t("titlePrimary")}
            titleMuted={t("titleMuted")}
            description={t("intro")}
          />
        </Reveal>

        {/* Big Apple-style Pull Quote on White */}
        <Reveal delay={0.08}>
          <div className="card-apple px-6 py-10 sm:px-12 sm:py-14 text-center">
            <blockquote className="mx-auto max-w-4xl text-[21px] sm:text-[26px] md:text-[28px] font-medium leading-[1.35] tracking-tight text-[var(--ink)]">
              &ldquo;{t("quoteBefore")}{" "}
              <span className="font-semibold text-[var(--gold)]">
                {t("quoteStrong")}
              </span>{" "}
              {t("quoteAfter")}&rdquo;
            </blockquote>
            <p className="mt-5 text-[14px] font-medium text-[var(--subtle)]">
              {t("quoteCaption")}
            </p>
          </div>
        </Reveal>

        {/* 4 Pillars: 4-col desktop, 2-col tablet, horizontal snap on mobile */}
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const tint = PILLAR_TINTS[idx % PILLAR_TINTS.length];
            return (
              <Reveal
                key={pillar.num}
                delay={0.08 * idx}
                className="min-w-[82%] snap-center sm:min-w-0"
              >
                <article className="card-apple flex h-full flex-col justify-between p-7">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow-gold">{pillar.num}</span>
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full"
                        style={{ backgroundColor: tint }}
                      >
                        <Icon className="h-5 w-5 text-[var(--ink)]" />
                      </div>
                    </div>
                    <h3 className="headline-card text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[var(--muted)]">
                      {pillar.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Stats Strip */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.12}>
          <div className="flex justify-center pt-2">
            <GlassButton
              variant="gloss-ink"
              size="lg"
              icon={<ArrowRight className="h-4 w-4" />}
              asChild
            >
              <a href="#contact">{t("cta")}</a>
            </GlassButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

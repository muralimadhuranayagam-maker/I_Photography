"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";
import type { ReviewItem } from "@/lib/types";
import { ReviewPolaroids } from "@/components/sections/ReviewPolaroids";

export function ExperienceSection({ reviews }: { reviews: ReviewItem[] }) {
  const t = useTranslations("experience");
  const steps = t.raw("steps") as Array<{ title: string; desc: string }>;

  return (
    <section id="experience" className="bg-white pt-[88px] md:pt-[136px]">
      <div className="container-apple space-y-20 md:space-y-28">
        <Reveal>
          <MonoHeading
            index="06"
            label={t("label")}
            title={t("title")}
            titleSoft={t("titleSoft")}
          />
        </Reveal>

        {/* Process: four steps on a hairline */}
        <ol className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <Reveal key={s.title} delay={0.06 * idx}>
              <li className="relative h-full border-t border-[#0a0a0a] pt-8 sm:pr-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#0a0a0a]"
                />
                <span className="font-display text-[13px] text-[#9a9a9a]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[22px] font-medium tracking-tight text-[#0a0a0a]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[260px] text-[15px] leading-[1.65] text-[#5c5c5c]">
                  {s.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-20 md:mt-28">
        <ReviewPolaroids
          reviews={reviews}
          label={t("testimonialsLabel")}
          prevLabel={t("prev")}
          nextLabel={t("next")}
          ratingText={t("ratingText")}
        />
      </div>
    </section>
  );
}

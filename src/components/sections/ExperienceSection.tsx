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
      <div className="container-apple space-y-14 sm:space-y-20 md:space-y-28">
        <Reveal>
          <MonoHeading
            index="06"
            label={t("label")}
            title={t("title")}
            titleSoft={t("titleSoft")}
          />
        </Reveal>

        {/* Process: four steps on a hairline */}
        <ol className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-0 lg:grid-cols-4">
          {steps.map((s, idx) => (
            <Reveal key={s.title} delay={0.06 * idx}>
              <li className="relative h-full border-t border-[#0a0a0a] pt-6 sm:pt-8 sm:pr-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-[#0a0a0a]"
                />
                <span className="font-display text-[13px] text-[#9a9a9a]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 break-words font-display text-[18px] font-medium tracking-tight text-[#0a0a0a] sm:text-[22px]">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[260px] break-words text-[13px] leading-[1.6] text-[#5c5c5c] sm:mt-3 sm:text-[15px] sm:leading-[1.65]">
                  {s.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-16 sm:mt-20 md:mt-28">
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

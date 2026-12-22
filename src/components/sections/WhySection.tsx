"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";

/** `image` comes from Site Settings → Homepage section photos (placeholder until uploaded). */
export function WhySection({ image }: { image: string }) {
  const t = useTranslations("why");
  const reasons = t.raw("reasons") as Array<{ title: string; desc: string }>;

  return (
    <section id="why" className="mono-section bg-[#0a0a0a] text-white">
      <div className="container-apple grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Left: heading + image (sticky on desktop) */}
        <div className="lg:col-span-5">
          <div className="space-y-12 lg:sticky lg:top-28">
            <Reveal>
              <MonoHeading
                dark
                index="05"
                label={t("label")}
                title={t("title")}
                titleSoft={t("titleSoft")}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative isolate hidden aspect-[3/4] max-w-[420px] overflow-hidden rounded-[18px] lg:block">
                <Image
                  src={image}
                  alt={t("imageAlt")}
                  fill
                  sizes="420px"
                  className="object-cover grayscale"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right: six numbered reasons */}
        <ol className="grid grid-cols-2 gap-x-5 sm:gap-x-10 lg:col-span-7 lg:self-end">
          {reasons.map((r, idx) => (
            <Reveal key={r.title} delay={0.05 * (idx % 2)}>
              <li className="border-t border-white/15 py-6 sm:py-9">
                <span className="font-display text-[13px] text-white/40">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 break-words font-display text-[17px] font-medium leading-snug tracking-tight sm:mt-4 sm:text-[21px]">
                  {r.title}
                </h3>
                <p className="mt-2 break-words text-[13px] leading-[1.6] text-white/60 sm:mt-3 sm:text-[15px] sm:leading-[1.65]">
                  {r.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

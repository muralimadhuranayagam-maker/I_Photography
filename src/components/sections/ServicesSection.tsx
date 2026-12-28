"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";
import { scrollToSection } from "@/components/providers/SmoothScrollProvider";
import type { ServiceItem } from "@/lib/types";

interface ServicesSectionProps {
  services: ServiceItem[];
  onBookExperience: (eventTypeKey: string) => void;
}

export function ServicesSection({
  services,
  onBookExperience,
}: ServicesSectionProps) {
  const t = useTranslations("services");
  const perks = t.raw("perks") as Array<{ title: string; titleSoft: string; desc: string }>;

  const enquire = (eventTypeKey: string) => {
    onBookExperience(eventTypeKey); // pre-fills the event type in the booking form
    scrollToSection("booking");
  };

  return (
    <section id="services" className="mono-section pt-11 md:pt-[68px] bg-[#f7f7f7]">
      <div className="container-apple space-y-14 md:space-y-20">
        <Reveal>
          <MonoHeading
            index="03"
            label={t("label")}
            title={t("title")}
            titleSoft={t("titleSoft")}
          />
        </Reveal>

        {/* What every booking includes, whichever service is chosen */}
        <Reveal>
          <div className="rounded-[18px] bg-[#0a0a0a] px-7 py-8 text-white sm:px-10 sm:py-11 lg:px-14">
            <p className="mono-label !text-white/60 before:!bg-white/40">{t("perksLabel")}</p>
            <dl className="mt-7 grid gap-7 sm:mt-9 sm:grid-cols-2 sm:gap-0">
              {perks.map((perk, i) => (
                <div
                  key={perk.title}
                  className={
                    i > 0
                      ? "border-t border-white/15 pt-7 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0 lg:pl-14"
                      : "sm:pr-10 lg:pr-14"
                  }
                >
                  <dt className="break-words font-display text-[30px] font-medium leading-[1.12] tracking-tight sm:text-[26px] md:text-[34px] lg:text-[46px]">
                    {perk.title} <span className="block font-normal text-white/50">{perk.titleSoft}</span>
                  </dt>
                  <dd className="mt-3 max-w-[400px] text-[15px] leading-[1.65] text-white/65 sm:mt-4">
                    {perk.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Phones: a sideways swipe row (next card peeks in); 2 and 3 columns from 640px */}
        <div className="swipe-row grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, idx) => (
            <Reveal key={srv.id} delay={0.06 * (idx % 3)} className="swipe-card">
              <article className="group flex h-full min-w-0 flex-col">
                <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[18px] bg-[#e9e9e9] sm:aspect-[4/5]">
                  <Image
                    src={srv.image.url}
                    alt={srv.image.alt || srv.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col pt-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#dedede] pb-4">
                    <h3 className="min-w-0 break-words font-display text-[22px] font-medium leading-tight tracking-tight text-[#0a0a0a]">
                      {srv.title}
                    </h3>
                    <span className="font-display text-[13px] text-[#9a9a9a]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-3 text-[15px] leading-[1.65] text-[#5c5c5c]">
                    {srv.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {srv.inclusions.slice(0, 3).map((inc, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[13px] leading-snug text-[#3d3d3d]"
                      >
                        <span aria-hidden="true" className="text-[#9a9a9a]">—</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => enquire(srv.eventTypeKey)}
                      className="link-arrow"
                    >
                      {t("enquire")}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Custom / destination tile */}
          <Reveal delay={0.06 * (services.length % 3)} className="swipe-card">
            <div className="flex h-full min-h-[320px] flex-col justify-between rounded-[18px] bg-[#0a0a0a] p-8 text-white sm:min-h-[420px] sm:p-10">
              <span className="font-display text-[13px] text-white/50">
                {String(services.length + 1).padStart(2, "0")}
              </span>
              <div className="space-y-5">
                <h3 className="font-display text-[28px] font-medium leading-[1.15] tracking-tight">
                  {t("customTitle")}
                </h3>
                <p className="text-[15px] leading-[1.65] text-white/65">
                  {t("customBody")}
                </p>
                <button
                  type="button"
                  onClick={() => enquire("Other")}
                  className="btn-line !border-white !text-white hover:!bg-white hover:!text-[#0a0a0a]"
                >
                  {t("customCta")}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

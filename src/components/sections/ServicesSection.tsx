"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Carousel } from "@/components/ui/Carousel";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/motion/Reveal";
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

  const handleBookClick = (eventTypeKey: string) => {
    onBookExperience(eventTypeKey);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="section-pad bg-[var(--bg)]">
      <div className="container-apple mb-10">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titlePrimary={t("titlePrimary")}
            titleMuted={t("titleMuted")}
          />
        </Reveal>
      </div>

      {/* Apple Store-style Horizontal Carousel */}
      <Carousel
        prevAriaLabel={t("prevCard")}
        nextAriaLabel={t("nextCard")}
      >
        {services.map((srv) => (
          <article
            key={srv.id}
            className="card-apple snap-start flex w-[310px] sm:w-[380px] shrink-0 flex-col justify-between p-5 sm:p-6 min-h-[540px]"
          >
            <div className="space-y-5">
              {/* Top Photo Area (Apple product card style) */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]"
                style={{ backgroundColor: srv.tint }}
              >
                <Image
                  src={srv.image.url}
                  alt={srv.image.alt || srv.title}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-2.5">
                <p className="eyebrow-gold">{srv.eyebrow}</p>
                <h3 className="text-[22px] sm:text-[25px] font-semibold leading-snug tracking-tight text-[var(--ink)]">
                  {srv.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.5] text-[var(--muted)]">
                  {srv.description}
                </p>
              </div>

              <div className="h-px bg-[var(--hairline)]/70" />

              <ul className="space-y-2.5">
                {srv.inclusions.map((inc, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14px] leading-snug text-[var(--ink)]/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => handleBookClick(srv.eventTypeKey)}
                className="text-[15px] font-medium text-[var(--link)] hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded"
              >
                {t("bookExperience")}
              </button>
            </div>
          </article>
        ))}
      </Carousel>

      {/* Bespoke Destination Banner */}
      <div className="container-apple mt-10">
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-6 rounded-[22px] bg-[var(--gold-soft)] p-7 sm:p-10 md:flex-row md:items-center md:justify-between shadow-sm">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-[22px] sm:text-[26px] font-semibold leading-tight tracking-tight text-[var(--ink)]">
                {t("bannerTitle")}
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.5] text-[var(--muted)]">
                {t("bannerBody")}
              </p>
            </div>
            <div className="shrink-0">
              <GlassButton
                variant="gloss-ink"
                size="lg"
                onClick={() => handleBookClick("Wedding")}
              >
                {t("bannerCta")}
              </GlassButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

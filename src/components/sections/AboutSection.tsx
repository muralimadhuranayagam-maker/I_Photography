"use client";

import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AboutCinema } from "@/components/sections/AboutCinema";
import type { PhotoItem, SiteSettingsData } from "@/lib/types";

/** Photos come from Site Settings → Homepage section photos (placeholders until uploaded). */
export function AboutSection({
  images,
  stripPhotos,
}: {
  images: SiteSettingsData["sectionImages"];
  /** Portfolio photos shown on the curved strip inside the About opening. */
  stripPhotos: PhotoItem[];
}) {
  const t = useTranslations("about");
  const tp = useTranslations("portfolio");
  const [openIndex, setOpenIndex] = useState(-1);
  const stats = t.raw("stats") as Array<{ value: string; label: string }>;

  return (
    <section id="about" className="bg-white">
      <AboutCinema
        cover={images.aboutCover}
        coverAlt={t("coverAlt")}
        word={t("cinemaWord")}
        subtitle={t("cinemaSubtitle")}
        label={t("label")}
        tagline={t("cinemaTagline")}
        statement={t("statement")}
        photos={stripPhotos}
        onOpen={setOpenIndex}
        stripSwitch={tp("stripSwitch")}
        stripHint={tp("stripHint")}
      />
      <Lightbox
        open={openIndex >= 0}
        index={Math.max(0, openIndex)}
        close={() => setOpenIndex(-1)}
        slides={stripPhotos.map((p) => ({ src: p.image.url, alt: p.image.alt || p.title }))}
      />

      <div className="mono-section">
      <div className="container-apple grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Photos: portrait with an offset outline + a small detail shot */}
        <Reveal className="relative lg:col-span-5">
          <div className="relative mr-[18px] mb-[18px] sm:mr-10">
            <div className="frame-offset">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f2f2f2]">
                <Image
                  src={images.aboutPortrait}
                  alt={t("imageAlt")}
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover grayscale"
                />
              </div>
            </div>
            <div className="absolute -bottom-10 -right-2 hidden w-[42%] border-[6px] border-white bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:block sm:-right-10">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={images.aboutDetail}
                  alt={t("detailAlt")}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="lg:col-span-7">
          <Reveal>
            <MonoHeading
              index="02"
              label={t("studioLabel")}
              title={t("title")}
              titleSoft={t("titleSoft")}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 max-w-xl space-y-5 text-[16px] leading-[1.75] text-[#5c5c5c] sm:text-[17px]">
              <p>{t("body1")}</p>
              <p>{t("body2")}</p>
            </div>
            <div className="mt-8 border-l border-[#0a0a0a] pl-4">
              <p className="font-display text-[17px] font-medium text-[#0a0a0a]">
                {t("founderName")}
              </p>
              <p className="text-[13px] tracking-wide text-[#8a8a8a]">
                {t("founderRole")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="mt-12 grid grid-cols-3 border-y border-[#e6e6e6]">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={i > 0 ? "border-l border-[#e6e6e6] py-6 pl-4 sm:pl-6" : "py-6 pr-4"}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[28px] font-medium leading-none tracking-tight text-[#0a0a0a] sm:text-[40px]">
                    {s.value}
                  </dd>
                  <dd className="mt-2 text-[12px] leading-snug text-[#8a8a8a] sm:text-[13px]">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
            <a href="#services" className="link-arrow mt-10">
              {t("cta")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
      </div>
    </section>
  );
}

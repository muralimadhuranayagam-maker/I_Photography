"use client";

import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/ui/BrandMark";
import { FramedPortrait } from "@/components/ui/FramedPortrait";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";
import { AboutBeginnings } from "@/components/sections/AboutBeginnings";
import { AboutCinema } from "@/components/sections/AboutCinema";
import { AboutTeam } from "@/components/sections/AboutTeam";
import type { StripCurve } from "@/lib/strip-curves";
import type { PhotoItem, SiteSettingsData } from "@/lib/types";

/** Photos come from Site Settings → Homepage section photos (placeholders until uploaded). */
export function AboutSection({
  images,
  stripPhotos,
  stripCurve,
}: {
  images: SiteSettingsData["sectionImages"];
  /** Portfolio photos shown on the curved strip inside the About opening. */
  stripPhotos: PhotoItem[];
  /** How that strip bends, chosen in the admin (Scroll design). */
  stripCurve: StripCurve;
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
        stripCurve={stripCurve}
        stripHint={tp("stripHint")}
      />
      <Lightbox
        open={openIndex >= 0}
        index={Math.max(0, openIndex)}
        close={() => setOpenIndex(-1)}
        slides={stripPhotos.map((p) => ({ src: p.image.url, alt: p.image.alt || p.title }))}
      />

      <div className="mono-section pb-11 md:pb-[68px]">
      {/* The people who inspired the studio come first, then the owner */}
      <AboutBeginnings />
      <div className="container-apple mt-16 grid grid-cols-1 items-center gap-12 md:mt-32 md:gap-16 lg:grid-cols-12 lg:items-start lg:gap-20">
        {/* Photos: the owner's portrait with an offset outline + the brand card
            (or a small photo, once one is uploaded in Site settings) */}
        <Reveal className="relative lg:sticky lg:top-28 lg:col-span-5">
          <FramedPortrait
            src={images.aboutPortrait}
            alt={t("imageAlt")}
            sizes="(min-width: 1024px) 38vw, 90vw"
            className="mr-10 mb-[18px] max-sm:w-[78%]"
            cardClassName="-bottom-8 -right-8 w-[42%] border-[5px] sm:-bottom-10 sm:-right-10 sm:border-[6px]"
            card={
              images.aboutDetail ? (
                <Image
                  src={images.aboutDetail}
                  alt={t("detailAlt")}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden
                  className="@container flex h-full flex-col items-center justify-center gap-[10%] bg-[#0b0b0b] text-white"
                >
                  <BrandMark className="w-[48%]" />
                  <span className="whitespace-nowrap pl-[0.28em] text-[5cqw] uppercase leading-none tracking-[0.28em] text-white/80">
                    Ordinary Staysout
                  </span>
                </div>
              )
            }
          />
          {/* Who this is: the owner's name sits right under the portrait */}
          <div className="mt-12">
            <p className="person-name">{t("founderName")}</p>
            <p className="person-role">{t("founderRole")}</p>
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
          </Reveal>

          <Reveal delay={0.1}>
            <AboutTeam />
          </Reveal>

          <Reveal>
            <a href="#services" className="link-arrow mt-12">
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

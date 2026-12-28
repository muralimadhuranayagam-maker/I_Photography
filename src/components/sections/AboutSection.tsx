"use client";

import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { PersonCard } from "@/components/ui/PersonCard";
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
        {/* Order of people: the owner, the two who inspired the studio, then the team */}
        <div className="container-apple">
          <Reveal>
            <MonoHeading
              index="02"
              label={t("studioLabel")}
              title={t("title")}
              titleSoft={t("titleSoft")}
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 items-center gap-14 md:mt-16 min-[73.75rem]:grid-cols-2 min-[73.75rem]:gap-12">
            <Reveal>
              <PersonCard
                photo={images.aboutPortrait}
                photoAlt={t("imageAlt")}
                name={t("founderName")}
                role={t("founderRole")}
                logo={images.aboutDetail || undefined}
                logoAlt={t("detailAlt")}
              >
                <p>{t("body1")}</p>
                <p>{t("body2")}</p>
              </PersonCard>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="grid grid-cols-3 border-y border-[#e6e6e6]">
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
          </div>
        </div>

        <div className="mt-20 md:mt-32">
          <AboutBeginnings />
        </div>

        <div className="container-apple mt-20 md:mt-32">
          <Reveal>
            <p className="mono-label">{t("team.label")}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-12 min-[73.75rem]:grid-cols-2">
            <Reveal>
              <AboutTeam />
            </Reveal>
            <Reveal className="min-[73.75rem]:self-end">
              <a href="#services" className="link-arrow">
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

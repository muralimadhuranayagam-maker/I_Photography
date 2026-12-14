"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { MasonryGallery } from "@/components/portfolio/MasonryGallery";
import { ArtistryBand } from "@/components/portfolio/ArtistryBand";
import { Reveal } from "@/components/motion/Reveal";
import type { CategoryItem, PhotoItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PortfolioSectionProps {
  categories: CategoryItem[];
  photos: PhotoItem[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
  /** Photo behind the dark title band (Site Settings → Homepage section photos). */
  bandImage: string;
}

const INITIAL_BATCH = 9;

export function PortfolioSection({
  categories,
  photos,
  activeCategory,
  onCategoryChange,
  bandImage,
}: PortfolioSectionProps) {
  const t = useTranslations("portfolio");
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [lightboxState, setLightboxState] = useState({
    index: -1,
    autoplay: false,
  });

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return photos;
    return photos.filter(
      (p) =>
        p.categorySlug === activeCategory ||
        p.secondaryCategorySlug === activeCategory
    );
  }, [photos, activeCategory]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = displayedPhotos.length < filteredPhotos.length;

  const filters = [
    { id: "all", label: t("allWorks") },
    ...categories.map((c) => ({ id: c.slug, label: c.name })),
  ];

  const selectCategory = (slug: string) => {
    onCategoryChange(slug);
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <section id="portfolio" className="bg-white pb-[88px] md:pb-[136px]">
      <ArtistryBand
        image={bandImage}
        index="04"
        label={t("label")}
        lead={t("bandLead")}
        mid={t("bandMid")}
        end={t("bandEnd")}
      />

      <div className="container-apple space-y-12 pt-[88px] md:space-y-16 md:pt-[120px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <MonoHeading
              index="04"
              label={t("galleryLabel")}
              title={t("title")}
              titleSoft={t("titleSoft")}
            />
          </Reveal>
          <Reveal delay={0.06}>
            <Link href="/portfolio" className="link-arrow shrink-0">
              {t("viewAlbums")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>


      <div className="container-apple mt-12 space-y-12 md:mt-16 md:space-y-16">
        {/* Filters: plain text tabs with an underline, plus slideshow */}
        <Reveal delay={0.08}>
          <div className="flex flex-col gap-5 border-b border-[#e6e6e6] lg:flex-row lg:items-end lg:justify-between">
            <div
              role="tablist"
              aria-label={t("label")}
              className="-mb-px flex gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filters.map((f) => {
                const active = activeCategory === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(f.id)}
                    className={cn(
                      "shrink-0 cursor-pointer border-b pb-4 text-[14px] transition-colors whitespace-nowrap",
                      active
                        ? "border-[#0a0a0a] font-medium text-[#0a0a0a]"
                        : "border-transparent text-[#8a8a8a] hover:text-[#0a0a0a]"
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setLightboxState({ index: 0, autoplay: true })}
              className="mb-4 inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 text-[13px] font-medium text-[#0a0a0a] hover:opacity-70"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {t("playSlideshow")}
            </button>
          </div>
        </Reveal>

        <MasonryGallery
          photos={displayedPhotos}
          allSlidesPhotos={filteredPhotos}
          linkAlbums
          lightboxState={lightboxState}
          onLightboxChange={setLightboxState}
        />

        <div className="flex flex-col items-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((v) => v + INITIAL_BATCH)}
              className="btn-line"
            >
              {t("showMore")}
            </button>
          )}
          <p className="text-[13px] text-[#8a8a8a]">
            {t("showing", {
              shown: displayedPhotos.length,
              total: filteredPhotos.length,
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

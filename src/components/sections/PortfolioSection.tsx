"use client";

import React, { useMemo, useState } from "react";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { GlassButton } from "@/components/ui/GlassButton";
import { MasonryGallery } from "@/components/portfolio/MasonryGallery";
import { Reveal } from "@/components/motion/Reveal";
import type { CategoryItem, PhotoItem } from "@/lib/types";

interface PortfolioSectionProps {
  categories: CategoryItem[];
  photos: PhotoItem[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}

const INITIAL_BATCH = 12;

export function PortfolioSection({
  categories,
  photos,
  activeCategory,
  onCategoryChange,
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

  const segmentedItems = [
    { id: "all", label: t("allWorks"), count: photos.length },
    ...categories.map((c) => ({
      id: c.slug,
      label: c.name,
      count: c.count,
    })),
  ];

  const handleSelectCategory = (slug: string) => {
    onCategoryChange(slug);
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <section id="portfolio" className="section-pad bg-[var(--surface)]">
      <div className="container-apple space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titlePrimary={t("titlePrimary")}
            titleMuted={t("titleMuted")}
            description={t("description")}
          />
        </Reveal>

        {/* Controls row: Segmented filter + Play cinematic slideshow */}
        <Reveal delay={0.08}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SegmentedControl
              items={segmentedItems}
              value={activeCategory}
              onChange={handleSelectCategory}
            />

            <GlassButton
              variant="glass-dark"
              size="md"
              icon={<Play className="h-3.5 w-3.5 fill-current" />}
              iconPosition="left"
              onClick={() => setLightboxState({ index: 0, autoplay: true })}
              className="w-fit shrink-0"
            >
              {t("playSlideshow")}
            </GlassButton>
          </div>
        </Reveal>

        {/* Masonry Gallery */}
        <MasonryGallery
          photos={displayedPhotos}
          allSlidesPhotos={filteredPhotos}
          linkAlbums
          lightboxState={lightboxState}
          onLightboxChange={setLightboxState}
        />

        {/* Load more + showing count */}
        <div className="flex flex-col items-center gap-3 pt-4">
          {hasMore && (
            <GlassButton
              variant="glass-dark"
              size="md"
              onClick={() => setVisibleCount((v) => v + INITIAL_BATCH)}
            >
              {t("loadMore")}
            </GlassButton>
          )}
          <p className="text-[14px] text-[var(--muted)]">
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

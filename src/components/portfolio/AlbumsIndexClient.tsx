"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnnouncementRibbon } from "@/components/sections/AnnouncementRibbon";
import { SiteNav } from "@/components/sections/SiteNav";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Reveal } from "@/components/motion/Reveal";
import type {
  AlbumItem,
  CategoryItem,
  SiteSettingsData,
} from "@/lib/types";

interface AlbumsIndexClientProps {
  settings: SiteSettingsData;
  categories: CategoryItem[];
  albums: AlbumItem[];
  totalPhotosCount: number;
}

export function AlbumsIndexClient({
  settings,
  categories,
  albums,
  totalPhotosCount,
}: AlbumsIndexClientProps) {
  const t = useTranslations("albumsPage");
  const tNav = useTranslations("nav");
  const [activeCat, setActiveCat] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredAlbums = useMemo(() => {
    if (activeCat === "all") return albums;
    return albums.filter((a) => a.categorySlug === activeCat);
  }, [albums, activeCat]);

  const segmentedItems = [
    { id: "all", label: tNav("allWorks"), count: albums.length },
    ...categories
      .filter((c) => albums.some((a) => a.categorySlug === c.slug))
      .map((c) => ({
        id: c.slug,
        label: c.name,
        count: albums.filter((a) => a.categorySlug === c.slug).length,
      })),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <AnnouncementRibbon customText={settings.ribbonText} />

      <SiteNav
        categories={categories}
        featuredAlbums={albums}
        totalPhotosCount={totalPhotosCount}
        whatsappNumber={settings.whatsappNumber}
        onMenuOpenChange={setMobileMenuOpen}
      />

      <main className="flex-1 section-pad">
        <div className="container-apple space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow={t("eyebrow")}
              titlePrimary={t("titlePrimary")}
              titleMuted={t("titleMuted")}
              description={t("description")}
            />
          </Reveal>

          <SegmentedControl
            items={segmentedItems}
            value={activeCat}
            onChange={setActiveCat}
            layoutId="albums-filter-pill"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAlbums.map((album, idx) => (
              <Reveal key={album.id} delay={0.05 * idx}>
                <Link
                  href={`/portfolio/${album.slug}`}
                  className="card-apple group flex h-full flex-col overflow-hidden p-4 sm:p-5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-black/5">
                    <Image
                      src={album.coverImage.url}
                      alt={album.coverImage.alt || album.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between pt-5 space-y-4">
                    <div className="space-y-2">
                      <p className="eyebrow-gold">{album.categoryName}</p>
                      <h2 className="headline-card text-[var(--ink)] group-hover:text-[var(--link)] transition-colors">
                        {album.title}
                      </h2>
                      <p className="text-[14px] leading-[1.5] text-[var(--muted)] line-clamp-2">
                        {album.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--hairline)]/60 pt-3 text-[13px] text-[var(--subtle)]">
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{album.city}</span>
                      </span>
                      <span className="shrink-0 font-medium text-[var(--ink)]">
                        {t("framesCount", { count: album.gallery.length })}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsappNumber}
        hiddenByMenu={mobileMenuOpen}
      />
    </div>
  );
}

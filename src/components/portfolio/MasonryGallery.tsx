"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { SliceReveal } from "@/components/motion/SliceReveal";
import type { PhotoItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const FAVORITES_KEY = "irai_favorite_photos";
const FAVORITES_EVENT = "irai-favorites-updated";

function subscribeFavorites(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(FAVORITES_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(FAVORITES_EVENT, onChange);
  };
}

function getFavoritesSnapshot(): string {
  try {
    return window.localStorage.getItem(FAVORITES_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getFavoritesServerSnapshot(): string {
  return "[]";
}

interface MasonryGalleryProps {
  photos: PhotoItem[];
  allSlidesPhotos?: PhotoItem[];
  linkAlbums?: boolean;
  lightboxState?: { index: number; autoplay: boolean };
  onLightboxChange?: (state: { index: number; autoplay: boolean }) => void;
}

export function MasonryGallery({
  photos,
  allSlidesPhotos,
  linkAlbums = false,
  lightboxState,
  onLightboxChange,
}: MasonryGalleryProps) {
  const t = useTranslations("portfolio");
  const [internalLightbox, setInternalLightbox] = useState({
    index: -1,
    autoplay: false,
  });

  const activeLightbox = lightboxState ?? internalLightbox;
  const updateLightbox = onLightboxChange ?? setInternalLightbox;

  const rawFavorites = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    getFavoritesServerSnapshot
  );

  const favorites = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(rawFavorites);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawFavorites]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(FAVORITES_EVENT));
    } catch {
      // Ignore storage errors in private mode
    }
  };

  const slidesSource =
    allSlidesPhotos && allSlidesPhotos.length > 0 ? allSlidesPhotos : photos;
  const slides = slidesSource.map((p) => ({
    src: p.image.url,
    alt: p.image.alt || p.title,
    title: p.title,
    description: p.location,
  }));

  const openPhotoLightbox = (photo: PhotoItem) => {
    const idx = slidesSource.findIndex((item) => item.id === photo.id);
    updateLightbox({ index: idx >= 0 ? idx : 0, autoplay: false });
  };

  const renderCard = (photo: PhotoItem) => {
    const isSaved = favorites.includes(photo.id);
    const hasAlbumLink = linkAlbums && Boolean(photo.albumSlug);
    const aspectRatio =
      photo.image.width && photo.image.height
        ? `${photo.image.width} / ${photo.image.height}`
        : "4 / 5";

    const CardInner = (
      <div
        className="relative isolate w-full overflow-hidden rounded-[18px] bg-black/5"
        style={{ aspectRatio }}
      >
        <Image
          src={photo.image.url}
          alt={photo.image.alt || photo.title}
          fill
          sizes="(max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
        />
        <SliceReveal />

        {/* Bottom Gradient & Captions (always visible on mobile, fade-in on hover desktop) */}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition-opacity duration-300",
            "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
          )}
        />

        {/* Top-right floating glass action buttons */}
        <div className="absolute right-3 top-3 z-10 flex origin-top-right items-center gap-2 max-sm:right-2 max-sm:top-2 max-sm:scale-[0.82]">
          <GlassIconButton
            variant="glass"
            size="sm"
            aria-label={isSaved ? t("savedAria") : t("saveAria")}
            onClick={(e) => toggleFavorite(photo.id, e)}
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                isSaved ? "fill-[#ff3b30] text-[#ff3b30]" : "text-white"
              )}
            />
          </GlassIconButton>

          <GlassIconButton
            variant="glass"
            size="sm"
            aria-label={t("zoomAria")}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openPhotoLightbox(photo);
            }}
          >
            <Maximize2 className="h-3.5 w-3.5 text-white" />
          </GlassIconButton>
        </div>

        {/* Bottom Title & Location */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-3 transition-opacity duration-300 sm:p-5",
            "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
          )}
        >
          <div className="min-w-0">
            <h3 className="truncate text-[14px] sm:text-[20px] font-semibold leading-snug text-white">
              {photo.title}
            </h3>
            <p className="truncate text-[11px] sm:text-[13px] font-medium text-white/75">
              {photo.location}
            </p>
          </div>
          {hasAlbumLink && (
            <span className="hidden shrink-0 rounded-full bg-white/20 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md sm:inline">
              {t("openAlbum")}
            </span>
          )}
        </div>
      </div>
    );

    return (
      <motion.div
        key={photo.id}
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        className="mb-3 break-inside-avoid sm:mb-4"
      >
        {hasAlbumLink ? (
          <Link
            href={`/portfolio/${photo.albumSlug}`}
            className="group block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--link)]/40 rounded-[18px]"
          >
            {CardInner}
          </Link>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => openPhotoLightbox(photo)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPhotoLightbox(photo);
              }
            }}
            className="group block cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--link)]/40 rounded-[18px]"
          >
            {CardInner}
          </div>
        )}
      </motion.div>
    );
  };

  // Two balanced columns: each photo goes to the shorter column so far (by its shape).
  const phoneColumns = useMemo(() => {
    const cols: PhotoItem[][] = [[], []];
    const heights = [0, 0];
    for (const photo of photos) {
      const ratio =
        photo.image.width && photo.image.height ? photo.image.height / photo.image.width : 1.25;
      const i = heights[0] <= heights[1] ? 0 : 1;
      cols[i].push(photo);
      heights[i] += ratio;
    }
    return cols;
  }, [photos]);

  return (
    <>
      {/* Phones & tablets: two real columns (iPhone browsers mis-handle CSS multi-column:
          cards in the right column never "scroll into view" and the height comes out wrong). */}
      <div className="flex items-start gap-3 sm:gap-4 lg:hidden">
        {phoneColumns.map((column, ci) => (
          <div key={ci} className="flex min-w-0 flex-1 flex-col">
            <AnimatePresence mode="popLayout">{column.map(renderCard)}</AnimatePresence>
          </div>
        ))}
      </div>
      {/* Desktop: unchanged three-column masonry */}
      <div className="hidden columns-3 gap-4 lg:block">
        <AnimatePresence mode="popLayout">{photos.map(renderCard)}</AnimatePresence>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={activeLightbox.index >= 0}
        index={activeLightbox.index}
        close={() => updateLightbox({ index: -1, autoplay: false })}
        slides={slides}
        plugins={[Slideshow, Zoom, Thumbnails, Captions]}
        slideshow={{ autoplay: activeLightbox.autoplay, delay: 4000 }}
        zoom={{ maxZoomPixelRatio: 3 }}
        captions={{ descriptionTextAlign: "center" }}
        styles={{
          container: { backgroundColor: "rgba(10, 10, 12, 0.94)" },
        }}
      />
    </>
  );
}

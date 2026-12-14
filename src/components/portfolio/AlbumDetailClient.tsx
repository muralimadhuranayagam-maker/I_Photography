"use client";

import React, { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SiteNav } from "@/components/sections/SiteNav";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassButton } from "@/components/ui/GlassButton";
import { Carousel } from "@/components/ui/Carousel";
import { MasonryGallery } from "@/components/portfolio/MasonryGallery";
import { AlbumScrollViewer } from "@/components/portfolio/AlbumScrollViewer";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl, isPlaceholderLink } from "@/lib/whatsapp";
import type {
  AlbumItem,
  CategoryItem,
  PhotoItem,
  SiteSettingsData,
} from "@/lib/types";

const noopSubscribe = () => () => {};

interface AlbumDetailClientProps {
  album: AlbumItem;
  relatedAlbums: AlbumItem[];
  categories: CategoryItem[];
  settings: SiteSettingsData;
  totalPhotosCount: number;
}

export function AlbumDetailClient({
  album,
  relatedAlbums,
  categories,
  settings,
  totalPhotosCount,
}: AlbumDetailClientProps) {
  const t = useTranslations("albumsPage");
  const tSrv = useTranslations("services");
  const [lightboxState, setLightboxState] = useState({
    index: -1,
    autoplay: false,
  });
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const galleryPhotos: PhotoItem[] = album.gallery.map((g, idx) => ({
    id: `${album.id}-frame-${idx}`,
    title: g.caption || album.title,
    location: `${album.venue}, ${album.city}`,
    categorySlug: album.categorySlug,
    image: {
      url: g.image.url,
      alt: g.image.alt || g.caption || album.title,
      width: idx % 2 === 0 ? 1000 : 1200,
      height: idx % 2 === 0 ? 1300 : 900,
    },
    order: idx,
    showOnHomeGrid: false,
  }));

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const mapCategoryToEvent = (slug: string) => {
    switch (slug) {
      case "pre-wedding":
        return "Pre-wedding";
      case "haldi-rituals":
        return "Haldi/Sangeet";
      case "baby-shower":
        return "Baby shower";
      case "birthday":
        return "Birthday";
      case "bridal-portraits":
        return "Bridal portraits";
      default:
        return "Wedding";
    }
  };

  const eventKey = mapCategoryToEvent(album.categorySlug);
  // The page address is only known in the browser; "" during server render and hydration.
  const pageUrl = useSyncExternalStore(
    noopSubscribe,
    () => window.location.href,
    () => ""
  );
  const shareWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Take a look at "${album.title}" by IRAI Photographz: ${pageUrl}`
  );
  const igUrl = isPlaceholderLink(settings.instagramUrl)
    ? "https://instagram.com"
    : settings.instagramUrl;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <SiteNav
        categories={categories}
        featuredAlbums={relatedAlbums}
        totalPhotosCount={totalPhotosCount}
        whatsappNumber={settings.whatsappNumber}
        onMenuOpenChange={setMobileMenuOpen}
      />

      <main className="flex-1">
        {/* Dark Cinematic Album Hero */}
        <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-black text-white">
          <Image
            src={album.coverImage.url}
            alt={album.coverImage.alt || album.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
          />
          <div className="container-apple relative z-10 py-14 sm:py-20 space-y-3">
            <p className="eyebrow-gold !text-[#e9cf94]">{album.categoryName}</p>
            <h1 className="text-[42px] sm:text-[60px] md:text-[72px] font-bold leading-[1.05] tracking-[-0.02em]">
              {album.title}
            </h1>
            <p className="text-[16px] sm:text-[18px] text-white/80">
              {album.eventType} · {album.city} · {album.date}
            </p>
          </div>
        </section>

        {/* Story Intro + Details Strip */}
        <section className="section-pad bg-[var(--surface)]">
          <div className="container-apple space-y-10">
            <Reveal>
              <SectionHeader
                eyebrow={album.eventType}
                titlePrimary={t("theStoryPrimary")}
                titleMuted={album.summary}
              />
            </Reveal>

            {album.storyParagraphs.length > 0 && (
              <Reveal delay={0.06}>
                <div className="max-w-3xl space-y-4 text-[17px] leading-[1.6] text-[var(--ink)]/90">
                  {album.storyParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Glass-dark Details Strip */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="glass-btn glass-btn-glass-dark glass-btn-sm">
                <MapPin className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span>
                  {t("venueLabel")}: {album.venue}
                </span>
              </span>
              <span className="glass-btn glass-btn-glass-dark glass-btn-sm">
                <span>
                  {t("cityLabel")}: {album.city}
                </span>
              </span>
              <span className="glass-btn glass-btn-glass-dark glass-btn-sm">
                <Calendar className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span>
                  {t("dateLabel")}: {album.date}
                </span>
              </span>
              <span className="glass-btn glass-btn-glass-dark glass-btn-sm">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span>
                  {t("eventLabel")}: {album.eventType}
                </span>
              </span>
            </div>

            {/* Slideshow trigger */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)]/60 pt-6">
              <GlassButton
                variant="glass-dark"
                size="md"
                icon={<Play className="h-3.5 w-3.5 fill-current" />}
                iconPosition="left"
                onClick={() => setLightboxState({ index: 0, autoplay: true })}
              >
                {t("playSlideshow")}
              </GlassButton>

              {/* Share Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[13px] font-medium text-[var(--subtle)] mr-1">
                  {t("shareLabel")}:
                </span>
                <GlassButton
                  variant="glass-dark"
                  size="sm"
                  icon={<MessageCircle className="h-3.5 w-3.5 text-[var(--whatsapp)]" />}
                  iconPosition="left"
                  asChild
                >
                  <a
                    href={shareWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </GlassButton>
                <GlassButton
                  variant="glass-dark"
                  size="sm"
                  icon={
                    copied ? (
                      <Check className="h-3.5 w-3.5 text-[#15803d]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )
                  }
                  iconPosition="left"
                  onClick={handleCopyLink}
                >
                  {copied ? t("copied") : t("copyLink")}
                </GlassButton>
                <GlassButton
                  variant="glass-dark"
                  size="sm"
                  icon={<InstagramIcon className="h-3.5 w-3.5" />}
                  iconPosition="left"
                  asChild
                >
                  <a href={igUrl} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </GlassButton>
              </div>
            </div>
          </div>
        </section>

        {/* Full-screen scroll viewer: the first photos of the story, one at a time */}
        <AlbumScrollViewer
          photos={galleryPhotos.map((p) => ({ url: p.image.url, alt: p.image.alt, caption: p.title !== album.title ? p.title : undefined }))}
          title={album.title}
          nextLabel={t("viewerNext")}
          keepLabel={t("viewerKeep")}
          onOpen={(index) => setLightboxState({ index, autoplay: false })}
        />

        <section className="section-pad bg-[var(--surface)]">
          <div className="container-apple space-y-10">
            {/* Album Masonry Gallery */}
            <MasonryGallery
              photos={galleryPhotos}
              lightboxState={lightboxState}
              onLightboxChange={setLightboxState}
            />

            {/* Book a similar experience CTA */}
            <div className="flex justify-center pt-6">
              <GlassButton
                variant="gloss-ink"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
                asChild
              >
                <Link href={`/?event=${encodeURIComponent(eventKey)}#booking`}>
                  {t("bookSimilar")}
                </Link>
              </GlassButton>
            </div>
          </div>
        </section>

        {/* More Stories Carousel */}
        {relatedAlbums.length > 0 && (
          <section className="section-pad bg-[var(--bg)]">
            <div className="container-apple mb-10">
              <SectionHeader
                eyebrow={t("eyebrow")}
                titlePrimary={t("moreStoriesPrimary")}
                titleMuted={t("moreStoriesMuted")}
              />
            </div>

            <Carousel
              prevAriaLabel={tSrv("prevCard")}
              nextAriaLabel={tSrv("nextCard")}
            >
              {relatedAlbums.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/portfolio/${rel.slug}`}
                  className="card-apple group snap-start flex w-[300px] sm:w-[360px] shrink-0 flex-col overflow-hidden p-4"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-black/5">
                    <Image
                      src={rel.coverImage.url}
                      alt={rel.coverImage.alt || rel.title}
                      fill
                      sizes="360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-4 space-y-1">
                    <p className="eyebrow-gold">{rel.categoryName}</p>
                    <h3 className="text-[20px] font-semibold text-[var(--ink)] group-hover:text-[var(--link)]">
                      {rel.title}
                    </h3>
                    <p className="text-[13px] text-[var(--muted)]">
                      {rel.city} · {rel.date}
                    </p>
                  </div>
                </Link>
              ))}
            </Carousel>
          </section>
        )}
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsappNumber}
        hiddenByMenu={mobileMenuOpen}
      />
    </div>
  );
}

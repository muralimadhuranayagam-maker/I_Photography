"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnnouncementRibbon } from "@/components/sections/AnnouncementRibbon";
import { SiteNav } from "@/components/sections/SiteNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import type {
  AlbumItem,
  CategoryItem,
  InstagramPostItem,
  PhotoItem,
  ReviewItem,
  ServiceItem,
  SiteSettingsData,
} from "@/lib/types";

interface HomePageClientProps {
  settings: SiteSettingsData;
  categories: CategoryItem[];
  albums: AlbumItem[];
  photos: PhotoItem[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  instagramPosts: InstagramPostItem[];
}

function EventParamReader({
  onEvent,
}: {
  onEvent: (eventType: string) => void;
}) {
  const searchParams = useSearchParams();
  const ev = searchParams.get("event");

  useEffect(() => {
    if (ev) onEvent(ev);
  }, [ev, onEvent]);

  return null;
}

export function HomePageClient({
  settings,
  categories,
  albums,
  photos,
  services,
  reviews,
  instagramPosts,
}: HomePageClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [prefilledEventType, setPrefilledEventType] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredAlbums = albums.filter((a) => a.featured);
  const ctaBackdrop =
    photos[0]?.image.url || settings.heroSlides[0]?.image.url || "";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <Suspense fallback={null}>
        <EventParamReader onEvent={setPrefilledEventType} />
      </Suspense>

      <AnnouncementRibbon customText={settings.ribbonText} />

      <SiteNav
        categories={categories}
        featuredAlbums={featuredAlbums.length > 0 ? featuredAlbums : albums}
        totalPhotosCount={photos.length}
        whatsappNumber={settings.whatsappNumber}
        onSelectCategory={setActiveCategory}
        onMenuOpenChange={setMobileMenuOpen}
      />

      <main className="flex-1">
        <HeroSection slides={settings.heroSlides} stats={settings.stats} />

        <AboutSection />

        <PortfolioSection
          categories={categories}
          photos={photos}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <ServicesSection
          services={services}
          onBookExperience={(key) => setPrefilledEventType(key)}
        />

        <ReviewsSection reviews={reviews} />

        <InstagramSection
          posts={instagramPosts}
          handle={settings.instagramHandle}
          instagramUrl={settings.instagramUrl}
        />

        <ContactForm
          settings={settings}
          prefilledEventType={prefilledEventType}
        />

        <FinalCtaBand
          backdropImage={ctaBackdrop}
          whatsappNumber={settings.whatsappNumber}
        />
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsappNumber}
        hiddenByMenu={mobileMenuOpen}
      />
    </div>
  );
}

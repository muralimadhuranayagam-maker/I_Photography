"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SiteNav } from "@/components/sections/SiteNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { WhySection } from "@/components/sections/WhySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { ContactSection } from "@/components/sections/ContactSection";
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
  /** Still provided by the page; the Instagram section is not part of the client's layout. */
  instagramPosts?: InstagramPostItem[];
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
}: HomePageClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [prefilledEventType, setPrefilledEventType] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredAlbums = albums.filter((a) => a.featured);
  // First portfolio photos, shown on the curved strip inside About.
  const stripPhotos = useMemo(() => photos.slice(0, 14), [photos]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Suspense fallback={null}>
        <EventParamReader onEvent={setPrefilledEventType} />
      </Suspense>

      <SiteNav
        categories={categories}
        featuredAlbums={featuredAlbums.length > 0 ? featuredAlbums : albums}
        totalPhotosCount={photos.length}
        whatsappNumber={settings.whatsappNumber}
        onSelectCategory={setActiveCategory}
        onMenuOpenChange={setMobileMenuOpen}
      />

      <main className="flex-1">
        {/* Client's order: 1 Home · 2 About · 3 Services · 4 Portfolio · 5 Why us ·
            6 Client experience · 7 Booking & enquiry · 8 Contact */}
        <HeroSection />

        <AboutSection images={settings.sectionImages} stripPhotos={stripPhotos} />

        <ServicesSection
          services={services}
          onBookExperience={(key) => setPrefilledEventType(key)}
        />

        <PortfolioSection
          bandImage={settings.sectionImages.portfolioBand}
          categories={categories}
          photos={photos}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <WhySection image={settings.sectionImages.whyFeature} />

        <ExperienceSection reviews={reviews} />

        <BookingSection
          settings={settings}
          prefilledEventType={prefilledEventType}
        />

        <ContactSection settings={settings} />
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp
        whatsappNumber={settings.whatsappNumber}
        hiddenByMenu={mobileMenuOpen}
        showFromId="about-statement"
      />
    </div>
  );
}

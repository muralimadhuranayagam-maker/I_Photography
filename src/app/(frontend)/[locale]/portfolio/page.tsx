import React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteData } from "@/lib/cms";
import { AlbumsIndexClient } from "@/components/portfolio/AlbumsIndexClient";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isTa = locale === "ta";
  return {
    title: isTa
      ? "படத்தொகுப்பு ஆல்பங்கள் | IRAI Photographz"
      : "Portfolio Albums | IRAI Photographz",
    description: isTa
      ? "சென்னையிலிருந்து உலகின் பல திருமணத் தலங்கள் வரை முழுமையான திருமண மற்றும் குடும்ப விழா ஆல்பங்கள்."
      : "Explore complete wedding stories, pre-wedding editorials, and intimate celebrations by IRAI Photographz.",
    alternates: {
      canonical: isTa ? "/ta/portfolio" : "/portfolio",
      languages: {
        en: "/portfolio",
        ta: "/ta/portfolio",
      },
    },
  };
}

export default async function PortfolioAlbumsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = (locale === "ta" ? "ta" : "en") as Locale;
  setRequestLocale(typedLocale);

  const data = await getSiteData(typedLocale);

  return (
    <AlbumsIndexClient
      settings={data.settings}
      categories={data.categories}
      albums={data.albums}
      totalPhotosCount={data.photos.length}
    />
  );
}

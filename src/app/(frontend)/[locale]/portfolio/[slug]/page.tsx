import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getAlbumBySlug, getSiteData } from "@/lib/cms";
import { AlbumDetailClient } from "@/components/portfolio/AlbumDetailClient";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = (locale === "ta" ? "ta" : "en") as Locale;
  const { album } = await getAlbumBySlug(slug, typedLocale);

  if (!album) {
    return { title: "Album Not Found | IRAI Photographz" };
  }

  return {
    title: `${album.title} — ${album.city} | IRAI Photographz`,
    description: album.summary,
    alternates: {
      canonical:
        typedLocale === "ta"
          ? `/ta/portfolio/${album.slug}`
          : `/portfolio/${album.slug}`,
      languages: {
        en: `/portfolio/${album.slug}`,
        ta: `/ta/portfolio/${album.slug}`,
      },
    },
    openGraph: {
      title: `${album.title} — ${album.eventType}`,
      description: album.summary,
      images: album.coverImage.url
        ? [
            {
              url: album.coverImage.url,
              width: 1200,
              height: 800,
              alt: album.coverImage.alt || album.title,
            },
          ]
        : [],
    },
  };
}

export default async function AlbumDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = (locale === "ta" ? "ta" : "en") as Locale;
  setRequestLocale(typedLocale);

  const [{ album, related, settings }, siteData] = await Promise.all([
    getAlbumBySlug(slug, typedLocale),
    getSiteData(typedLocale),
  ]);

  if (!album) {
    notFound();
  }

  return (
    <AlbumDetailClient
      album={album}
      relatedAlbums={related}
      categories={siteData.categories}
      settings={settings}
      totalPhotosCount={siteData.photos.length}
    />
  );
}

import React from "react";
import { setRequestLocale } from "next-intl/server";
import { getSiteData } from "@/lib/cms";
import { HomePageClient } from "@/components/HomePageClient";
import type { Locale } from "@/lib/types";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = (locale === "ta" ? "ta" : "en") as Locale;
  setRequestLocale(typedLocale);

  const data = await getSiteData(typedLocale);

  return (
    <HomePageClient
      settings={data.settings}
      categories={data.categories}
      albums={data.albums}
      photos={data.photos}
      services={data.services}
      reviews={data.reviews}
      instagramPosts={data.instagramPosts}
    />
  );
}

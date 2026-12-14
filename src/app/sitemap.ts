import type { MetadataRoute } from "next";
import { getFallbackAlbums } from "@/lib/fallback-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://iraiphotography.com";
  const albums = getFallbackAlbums("en");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: `${baseUrl}/`,
          ta: `${baseUrl}/ta`,
        },
      },
    },
    {
      url: `${baseUrl}/ta`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/portfolio`,
          ta: `${baseUrl}/ta/portfolio`,
        },
      },
    },
    {
      url: `${baseUrl}/ta/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const albumRoutes: MetadataRoute.Sitemap = albums.flatMap((alb) => [
    {
      url: `${baseUrl}/portfolio/${alb.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/portfolio/${alb.slug}`,
          ta: `${baseUrl}/ta/portfolio/${alb.slug}`,
        },
      },
    },
    {
      url: `${baseUrl}/ta/portfolio/${alb.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ]);

  return [...staticRoutes, ...albumRoutes];
}

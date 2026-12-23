import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import type {
  AlbumItem,
  CategoryItem,
  InstagramPostItem,
  Locale,
  MediaAsset,
  PhotoItem,
  ReviewItem,
  ServiceItem,
  SiteSettingsData,
} from "./types";
import {
  getFallbackAlbums,
  getFallbackCategories,
  getFallbackInstagramPosts,
  getFallbackPhotos,
  getFallbackReviews,
  getFallbackServices,
  getFallbackSiteSettings,
} from "./fallback-data";
import { SITE_CONTENT_TAG } from "./cache-tags";
import { isStripCurve } from "./strip-curves";

function hasDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  // Skip live DB attempt if using an unstarted default localhost URL without explicit flag
  if (
    url === "postgresql://postgres:postgres@localhost:5432/irai_photographz" &&
    process.env.FORCE_LOCAL_DB !== "true"
  ) {
    return false;
  }
  return true;
}

interface SiteData {
  settings: SiteSettingsData;
  categories: CategoryItem[];
  albums: AlbumItem[];
  photos: PhotoItem[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  instagramPosts: InstagramPostItem[];
}

function resolveMedia(doc: unknown, fallbackAlt = ""): MediaAsset {
  if (!doc || typeof doc !== "object") {
    return { url: "", alt: fallbackAlt };
  }
  const m = doc as Record<string, unknown>;
  return {
    url: typeof m.url === "string" ? m.url : "",
    alt: typeof m.alt === "string" ? m.alt : fallbackAlt,
    width: typeof m.width === "number" ? m.width : undefined,
    height: typeof m.height === "number" ? m.height : undefined,
    credit: typeof m.credit === "string" ? m.credit : undefined,
  };
}

function extractLexicalParagraphs(rich: unknown): string[] {
  if (!rich || typeof rich !== "object") return [];
  const root = (rich as { root?: { children?: Array<{ children?: Array<{ text?: string }> }> } }).root;
  if (!root?.children) return [];
  return root.children
    .map((node) =>
      (node.children || [])
        .map((c) => c.text || "")
        .join("")
        .trim()
    )
    .filter(Boolean);
}

function getFallbackSiteData(locale: Locale): SiteData {
  return {
    settings: getFallbackSiteSettings(locale),
    categories: getFallbackCategories(locale),
    albums: getFallbackAlbums(locale),
    photos: getFallbackPhotos(locale),
    services: getFallbackServices(locale),
    reviews: getFallbackReviews(locale),
    instagramPosts: getFallbackInstagramPosts(locale),
  };
}

/** Reads everything from the CMS. Throws when the database can't be reached, so a failure is never cached. */
async function loadSiteData(locale: Locale): Promise<SiteData> {
  const fallback = getFallbackSiteData(locale);
  const payload = await getPayload({ config });

  const [
    settingsDoc,
    scrollDoc,
    catRes,
    albumRes,
    photoRes,
    serviceRes,
    reviewRes,
    igRes,
  ] = await Promise.all([
    payload.findGlobal({ slug: "site-settings", locale, fallbackLocale: "en", depth: 2 }),
    payload.findGlobal({ slug: "scroll-design", depth: 0 }),
    payload.find({ collection: "categories", locale, fallbackLocale: "en", sort: "order", limit: 20 }),
    payload.find({ collection: "albums", locale, fallbackLocale: "en", where: { published: { equals: true } }, sort: "-featured", limit: 50, depth: 2 }),
    payload.find({ collection: "photos", locale, fallbackLocale: "en", where: { showOnHomeGrid: { equals: true } }, sort: "order", limit: 120, depth: 2 }),
    payload.find({ collection: "services", locale, fallbackLocale: "en", sort: "order", limit: 20, depth: 2 }),
    payload.find({ collection: "reviews", locale, fallbackLocale: "en", sort: "order", limit: 30, depth: 2 }),
    payload.find({ collection: "instagram-posts", locale, fallbackLocale: "en", where: { visible: { equals: true } }, sort: "order", limit: 12, depth: 2 }),
  ]);

  if (photoRes.docs.length === 0) {
    return fallback;
  }

  const categories: CategoryItem[] = catRes.docs.map((c) => {
    const slug = String(c.slug);
    const matchingPhotos = photoRes.docs.filter((p) => {
      const pCat = p.category as { slug?: string } | undefined;
      return pCat?.slug === slug;
    });
    const firstImg = matchingPhotos[0]?.image;
    return {
      id: String(c.id),
      slug,
      name: String(c.name),
      order: Number(c.order ?? 0),
      count: matchingPhotos.length,
      previewImage: resolveMedia(firstImg).url || undefined,
    };
  });

  const albums: AlbumItem[] = albumRes.docs.map((a) => {
    const cat = a.category as { slug?: string; name?: string } | undefined;
    return {
      id: String(a.id),
      slug: String(a.slug),
      title: String(a.title),
      categorySlug: cat?.slug || "weddings",
      categoryName: cat?.name || "Weddings",
      eventType: String(a.eventType),
      venue: String(a.venue),
      city: String(a.city),
      date: String(a.date),
      coverImage: resolveMedia(a.coverImage, String(a.title)),
      summary: String(a.summary),
      storyParagraphs: extractLexicalParagraphs(a.story),
      gallery: Array.isArray(a.gallery)
        ? a.gallery.map((g) => ({
            image: resolveMedia(g.image, String(g.caption || a.title)),
            caption: g.caption ? String(g.caption) : undefined,
          }))
        : [],
      featured: Boolean(a.featured),
    };
  });

  const photos: PhotoItem[] = photoRes.docs.map((p) => {
    const cat = p.category as { slug?: string } | undefined;
    const alb = p.album as { slug?: string } | undefined;
    return {
      id: String(p.id),
      title: String(p.title),
      location: String(p.location),
      categorySlug: cat?.slug || "weddings",
      albumSlug: alb?.slug,
      image: resolveMedia(p.image, String(p.alt || p.title)),
      order: Number(p.order ?? 0),
      showOnHomeGrid: Boolean(p.showOnHomeGrid),
    };
  });

  const tints = ["#f4ecdd", "#d6e6f5", "#f6dde3", "#e3dcf5", "#dcebe0"];
  const services: ServiceItem[] = serviceRes.docs.map((s, idx) => ({
    id: String(s.id),
    eyebrow: String(s.eyebrow),
    title: String(s.title),
    description: String(s.description),
    inclusions: Array.isArray(s.inclusions)
      ? s.inclusions.map((inc) => String(inc.item))
      : [],
    image: resolveMedia(s.image, String(s.title)),
    eventTypeKey: String(s.eventTypeKey || "Wedding"),
    order: Number(s.order ?? idx),
    tint: tints[idx % tints.length],
  }));

  const reviews: ReviewItem[] = reviewRes.docs.map((r, idx) => ({
    id: String(r.id),
    coupleNames: String(r.coupleNames),
    weddingType: String(r.weddingType),
    venue: String(r.venue),
    quote: String(r.quote),
    rating: Number(r.rating ?? 5),
    photo: resolveMedia(r.avatar).url,
    initial: String(r.coupleNames || "I").charAt(0).toUpperCase(),
    tint: tints[idx % tints.length],
    order: Number(r.order ?? idx),
  }));

  const instagramPosts: InstagramPostItem[] = igRes.docs.map((ig, idx) => ({
    id: String(ig.id),
    image: resolveMedia(ig.image, String(ig.caption)),
    postUrl: String(ig.postUrl),
    caption: String(ig.caption),
    order: Number(ig.order ?? idx),
  }));

  const heroSlides =
    Array.isArray(settingsDoc.heroSlides) && settingsDoc.heroSlides.length > 0
      ? settingsDoc.heroSlides.map((hs) => ({
          image: resolveMedia(hs.image, String(hs.alt || "IRAI Photographz")),
          caption: hs.caption ? String(hs.caption) : undefined,
        }))
      : fallback.settings.heroSlides;

  const settings: SiteSettingsData = {
    ribbonText: String(settingsDoc.ribbonText || fallback.settings.ribbonText),
    heroSlides,
    sectionImages: {
      aboutCover:
        resolveMedia(settingsDoc.sectionImages?.aboutCover).url ||
        fallback.settings.sectionImages.aboutCover,
      aboutPortrait:
        resolveMedia(settingsDoc.sectionImages?.aboutPortrait).url ||
        fallback.settings.sectionImages.aboutPortrait,
      aboutDetail:
        resolveMedia(settingsDoc.sectionImages?.aboutDetail).url ||
        fallback.settings.sectionImages.aboutDetail,
      whyFeature:
        resolveMedia(settingsDoc.sectionImages?.whyFeature).url ||
        fallback.settings.sectionImages.whyFeature,
      portfolioBand:
        resolveMedia(settingsDoc.sectionImages?.portfolioBand).url ||
        fallback.settings.sectionImages.portfolioBand,
      bookingBackdrop:
        resolveMedia(settingsDoc.sectionImages?.bookingBackdrop).url ||
        fallback.settings.sectionImages.bookingBackdrop,
    },
    stats: {
      weddingsCount: String(settingsDoc.stats?.weddingsCount || fallback.settings.stats.weddingsCount),
      yearsCount: String(settingsDoc.stats?.yearsCount || fallback.settings.stats.yearsCount),
      ratingScore: String(settingsDoc.stats?.ratingScore || fallback.settings.stats.ratingScore),
      praisePercent: String(settingsDoc.stats?.praisePercent || fallback.settings.stats.praisePercent),
    },
    stripCurve: isStripCurve(scrollDoc.curve) ? scrollDoc.curve : fallback.settings.stripCurve,
    whatsappNumber: String(settingsDoc.whatsappNumber || fallback.settings.whatsappNumber),
    phone: String(settingsDoc.phone || fallback.settings.phone),
    email: String(settingsDoc.email || fallback.settings.email),
    studioAddress: String(settingsDoc.studioAddress || fallback.settings.studioAddress),
    studioHours: String(settingsDoc.studioHours || fallback.settings.studioHours),
    instagramHandle: String(settingsDoc.instagramHandle || fallback.settings.instagramHandle),
    instagramUrl: String(settingsDoc.instagramUrl || fallback.settings.instagramUrl),
    youtubeUrl: String(settingsDoc.youtubeUrl || fallback.settings.youtubeUrl),
    facebookUrl: String(settingsDoc.facebookUrl || fallback.settings.facebookUrl),
  };

  return {
    settings,
    categories: categories.length > 0 ? categories : fallback.categories,
    albums: albums.length > 0 ? albums : fallback.albums,
    photos: photos.length > 0 ? photos : fallback.photos,
    services: services.length > 0 ? services : fallback.services,
    reviews: reviews.length > 0 ? reviews : fallback.reviews,
    instagramPosts: instagramPosts.length > 0 ? instagramPosts : fallback.instagramPosts,
  };
}

/** Kept until something is saved in the admin (see hooks/refreshSite), re-checked hourly as a safety net. */
// Raise the version when the built-in default content changes, so an old copy isn't reused.
const loadCachedSiteData = unstable_cache(loadSiteData, ["site-data", "v4"], {
  tags: [SITE_CONTENT_TAG],
  revalidate: 3600,
});

export async function getSiteData(locale: Locale): Promise<SiteData> {
  if (!hasDatabaseConfigured()) return getFallbackSiteData(locale);
  try {
    return await loadCachedSiteData(locale);
  } catch (err) {
    console.error("[CMS] Could not load site content, showing the built-in content:", err);
    return getFallbackSiteData(locale);
  }
}

export async function getAlbumBySlug(
  slug: string,
  locale: Locale
): Promise<{ album: AlbumItem | null; related: AlbumItem[]; settings: SiteSettingsData }> {
  const data = await getSiteData(locale);
  const album = data.albums.find((a) => a.slug === slug) || null;
  const related = data.albums.filter((a) => a.slug !== slug);
  return { album, related, settings: data.settings };
}

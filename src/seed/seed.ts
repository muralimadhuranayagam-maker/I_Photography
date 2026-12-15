import fs from "fs";
import { getPayload } from "payload";
import config from "../payload.config";
import {
  VERIFIED_UNSPLASH_POOL,
  getFallbackAlbums,
  getFallbackCategories,
  getFallbackInstagramPosts,
  getFallbackPhotos,
  getFallbackReviews,
  getFallbackServices,
  getFallbackSiteSettings,
} from "../lib/fallback-data";

if (fs.existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

function buildLexicalStory(paragraphs: string[]) {
  return {
    root: {
      type: "root",
      format: "" as const,
      indent: 0,
      version: 1,
      direction: "ltr" as const,
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "" as const,
        indent: 0,
        version: 1,
        direction: "ltr" as const,
        textFormat: 0,
        textStyle: "",
        children: [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text,
            type: "text",
            version: 1,
          },
        ],
      })),
    },
  };
}

function findPoolIndexByUrl(url: string): number {
  const idx = VERIFIED_UNSPLASH_POOL.findIndex((item) =>
    url.startsWith(item.base)
  );
  return idx >= 0 ? idx : 0;
}

async function seed() {
  console.log("Initializing Payload CMS...");
  const payload = await getPayload({ config });

  console.log(
    `Downloading & uploading ${VERIFIED_UNSPLASH_POOL.length} Unsplash images to Payload Media...`
  );
  const mediaIds: Array<number> = [];

  for (let i = 0; i < VERIFIED_UNSPLASH_POOL.length; i++) {
    const item = VERIFIED_UNSPLASH_POOL[i];
    const fetchUrl = `${item.base}?auto=format&fit=crop&w=1400&q=80`;
    const res = await fetch(fetchUrl);
    if (!res.ok) {
      throw new Error(`Failed downloading Unsplash image ${fetchUrl}: ${res.status}`);
    }
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const createdMedia = await payload.create({
      collection: "media",
      locale: "en",
      data: {
        alt: item.topic,
        credit: `Photo by ${item.credit} on Unsplash`,
      },
      file: {
        data: buffer,
        mimetype: "image/jpeg",
        name: `irai-seed-${String(i + 1).padStart(2, "0")}.jpg`,
        size: buffer.length,
      },
    });
    mediaIds.push(createdMedia.id);
    console.log(`  [${i + 1}/${VERIFIED_UNSPLASH_POOL.length}] Uploaded: ${item.topic}`);
  }

  // Categories
  const enCats = getFallbackCategories("en");
  const taCats = getFallbackCategories("ta");
  const categoryIdMap = new Map<string, number>();

  for (let i = 0; i < enCats.length; i++) {
    const en = enCats[i];
    const ta = taCats[i];
    const doc = await payload.create({
      collection: "categories",
      locale: "en",
      data: {
        name: en.name,
        slug: en.slug,
        order: en.order,
      },
    });
    await payload.update({
      collection: "categories",
      id: doc.id,
      locale: "ta",
      data: {
        name: ta.name,
      },
    });
    categoryIdMap.set(en.slug, doc.id);
  }
  console.log(`Seeded ${enCats.length} categories (EN + TA).`);

  // Albums
  const enAlbums = getFallbackAlbums("en");
  const taAlbums = getFallbackAlbums("ta");
  const albumIdMap = new Map<string, number>();

  for (let i = 0; i < enAlbums.length; i++) {
    const en = enAlbums[i];
    const ta = taAlbums[i];
    const coverMediaId = mediaIds[findPoolIndexByUrl(en.coverImage.url)];
    const categoryId = categoryIdMap.get(en.categorySlug)!;

    const doc = await payload.create({
      collection: "albums",
      locale: "en",
      data: {
        title: en.title,
        slug: en.slug,
        category: categoryId,
        eventType: en.eventType,
        venue: en.venue,
        city: en.city,
        date: en.date,
        coverImage: coverMediaId,
        summary: en.summary,
        story: buildLexicalStory(en.storyParagraphs),
        gallery: en.gallery.map((g) => ({
          image: mediaIds[findPoolIndexByUrl(g.image.url)],
          caption: g.caption || "",
        })),
        featured: en.featured,
        published: true,
        seoTitle: `${en.title} — ${en.city} | IRAI Photographz`,
        seoDescription: en.summary,
      },
    });

    await payload.update({
      collection: "albums",
      id: doc.id,
      locale: "ta",
      data: {
        title: ta.title,
        eventType: ta.eventType,
        venue: ta.venue,
        city: ta.city,
        summary: ta.summary,
        story: buildLexicalStory(ta.storyParagraphs),
        // keep the row ids: without them the rows are recreated and lose their English text
        gallery: ta.gallery.map((g, gIdx) => ({
          id: doc.gallery?.[gIdx]?.id,
          image: mediaIds[findPoolIndexByUrl(en.gallery[gIdx]?.image.url || g.image.url)],
          caption: g.caption || "",
        })),
        seoTitle: `${ta.title} — ${ta.city} | IRAI Photographz`,
        seoDescription: ta.summary,
      },
    });

    albumIdMap.set(en.slug, doc.id);
  }
  console.log(`Seeded ${enAlbums.length} albums (EN + TA).`);

  // Photos (~59)
  const enPhotos = getFallbackPhotos("en");
  const taPhotos = getFallbackPhotos("ta");

  for (let i = 0; i < enPhotos.length; i++) {
    const en = enPhotos[i];
    const ta = taPhotos[i];
    const mediaId = mediaIds[findPoolIndexByUrl(en.image.url)];
    const categoryId = categoryIdMap.get(en.categorySlug)!;
    const albumId = en.albumSlug ? albumIdMap.get(en.albumSlug) : undefined;

    const doc = await payload.create({
      collection: "photos",
      locale: "en",
      data: {
        title: en.title,
        location: en.location,
        category: categoryId,
        album: albumId,
        image: mediaId,
        alt: en.image.alt,
        credit: en.image.credit || "",
        order: en.order,
        showOnHomeGrid: en.showOnHomeGrid,
      },
    });

    await payload.update({
      collection: "photos",
      id: doc.id,
      locale: "ta",
      data: {
        title: ta.title,
        location: ta.location,
        alt: ta.image.alt,
      },
    });
  }
  console.log(`Seeded ${enPhotos.length} photos (EN + TA).`);

  // Services
  const enServices = getFallbackServices("en");
  const taServices = getFallbackServices("ta");
  for (let i = 0; i < enServices.length; i++) {
    const en = enServices[i];
    const ta = taServices[i];
    const mediaId = mediaIds[findPoolIndexByUrl(en.image.url)];

    const doc = await payload.create({
      collection: "services",
      locale: "en",
      data: {
        eyebrow: en.eyebrow,
        title: en.title,
        description: en.description,
        inclusions: en.inclusions.map((item) => ({ item })),
        image: mediaId,
        eventTypeKey: en.eventTypeKey,
        order: en.order,
      },
    });

    await payload.update({
      collection: "services",
      id: doc.id,
      locale: "ta",
      data: {
        eyebrow: ta.eyebrow,
        title: ta.title,
        description: ta.description,
        inclusions: ta.inclusions.map((item, idx) => ({
          id: doc.inclusions?.[idx]?.id,
          item,
        })),
      },
    });
  }
  console.log(`Seeded ${enServices.length} services (EN + TA).`);

  // Reviews
  const enReviews = getFallbackReviews("en");
  const taReviews = getFallbackReviews("ta");
  for (let i = 0; i < enReviews.length; i++) {
    const en = enReviews[i];
    const ta = taReviews[i];

    const doc = await payload.create({
      collection: "reviews",
      locale: "en",
      data: {
        coupleNames: en.coupleNames,
        weddingType: en.weddingType,
        venue: en.venue,
        quote: en.quote,
        rating: en.rating,
        avatar: en.photo ? mediaIds[findPoolIndexByUrl(en.photo)] : undefined,
        order: en.order,
      },
    });

    await payload.update({
      collection: "reviews",
      id: doc.id,
      locale: "ta",
      data: {
        coupleNames: ta.coupleNames,
        weddingType: ta.weddingType,
        venue: ta.venue,
        quote: ta.quote,
      },
    });
  }
  console.log(`Seeded ${enReviews.length} reviews (EN + TA).`);

  // Instagram Posts
  const enIg = getFallbackInstagramPosts("en");
  const taIg = getFallbackInstagramPosts("ta");
  for (let i = 0; i < enIg.length; i++) {
    const en = enIg[i];
    const ta = taIg[i];
    const mediaId = mediaIds[findPoolIndexByUrl(en.image.url)];

    const doc = await payload.create({
      collection: "instagram-posts",
      locale: "en",
      data: {
        image: mediaId,
        postUrl: en.postUrl,
        caption: en.caption,
        order: en.order,
        visible: true,
      },
    });

    await payload.update({
      collection: "instagram-posts",
      id: doc.id,
      locale: "ta",
      data: {
        caption: ta.caption,
      },
    });
  }
  console.log(`Seeded ${enIg.length} Instagram tiles (EN + TA).`);

  // Site Settings Global
  const enSettings = getFallbackSiteSettings("en");
  const taSettings = getFallbackSiteSettings("ta");

  const savedSettings = await payload.updateGlobal({
    slug: "site-settings",
    locale: "en",
    data: {
      ribbonText: enSettings.ribbonText,
      heroSlides: enSettings.heroSlides.map((s) => ({
        image: mediaIds[findPoolIndexByUrl(s.image.url)],
        alt: s.image.alt,
        caption: s.caption || "",
      })),
      stats: enSettings.stats,
      whatsappNumber: enSettings.whatsappNumber,
      phone: enSettings.phone,
      email: enSettings.email,
      studioAddress: enSettings.studioAddress,
      studioHours: enSettings.studioHours,
      instagramHandle: enSettings.instagramHandle,
      instagramUrl: enSettings.instagramUrl,
      youtubeUrl: enSettings.youtubeUrl,
      facebookUrl: enSettings.facebookUrl,
    },
  });

  await payload.updateGlobal({
    slug: "site-settings",
    locale: "ta",
    data: {
      ribbonText: taSettings.ribbonText,
      heroSlides: taSettings.heroSlides.map((s, idx) => ({
        id: savedSettings.heroSlides?.[idx]?.id,
        image: mediaIds[findPoolIndexByUrl(enSettings.heroSlides[idx].image.url)],
        alt: s.image.alt,
        caption: s.caption || "",
      })),
      studioAddress: taSettings.studioAddress,
      studioHours: taSettings.studioHours,
    },
  });

  console.log("Seeded SiteSettings global (EN + TA). Done!");
  process.exit(0);
}

await seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});

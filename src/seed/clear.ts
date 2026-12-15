import fs from "fs";
import { getPayload } from "payload";
import config from "../payload.config";

if (fs.existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

async function clearSeedData() {
  console.log("Initializing Payload CMS...");
  const payload = await getPayload({ config });

  const collections = [
    "photos",
    "albums",
    "services",
    "reviews",
    "instagram-posts",
    "categories",
    "media",
  ] as const;

  for (const slug of collections) {
    const res = await payload.find({ collection: slug, limit: 500 });
    for (const doc of res.docs) {
      await payload.delete({ collection: slug, id: doc.id });
    }
    console.log(`Cleared ${res.docs.length} documents from "${slug}".`);
  }

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      heroSlides: [],
    },
  });
  console.log("Cleared SiteSettings heroSlides. Users & Enquiries preserved.");
  process.exit(0);
}

await clearSeedData().catch((err) => {
  console.error("Seed clear error:", err);
  process.exit(1);
});

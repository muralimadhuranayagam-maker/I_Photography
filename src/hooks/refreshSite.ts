import type { CollectionConfig, GlobalConfig } from "payload";
import { SITE_CONTENT_TAG } from "../lib/cache-tags";

/** Drops the cached site content so the next visitor gets what was just saved in the admin. */
async function refreshSite() {
  try {
    const { revalidateTag } = await import("next/cache");
    revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  } catch {
    // Outside Next.js (e.g. `npm run seed`) there is no page cache to refresh.
  }
}

export function refreshesSite(collection: CollectionConfig): CollectionConfig {
  return {
    ...collection,
    hooks: {
      ...collection.hooks,
      afterChange: [...(collection.hooks?.afterChange ?? []), refreshSite],
      afterDelete: [...(collection.hooks?.afterDelete ?? []), refreshSite],
    },
  };
}

export function globalRefreshesSite(global: GlobalConfig): GlobalConfig {
  return {
    ...global,
    hooks: {
      ...global.hooks,
      afterChange: [...(global.hooks?.afterChange ?? []), refreshSite],
    },
  };
}

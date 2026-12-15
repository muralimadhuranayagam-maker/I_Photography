import type { CollectionConfig } from "payload";
import { uploadOriginalOnly } from "../hooks/uploadOriginalOnly";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo file", plural: "Photo library" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    group: "Portfolio",
    description: "Every photo you have uploaded. Add photos here, then pick them for albums, services and more.",
    defaultColumns: ["filename", "alt", "updatedAt"],
  },
  hooks: {
    beforeChange: [uploadOriginalOnly],
  },
  upload: {
    staticDir: "public/media",
    mimeTypes: ["image/*"],
    // Cloudinary makes the small square preview itself; local uploads use the stored thumbnail
    adminThumbnail: ({ doc }) => {
      const url = typeof doc.url === "string" ? doc.url : null;
      if (url?.includes("res.cloudinary.com")) {
        return url.replace("/upload/", "/upload/c_fill,w_480,h_480,q_auto,f_auto/");
      }
      const sizes = doc.sizes as { thumbnail?: { url?: string | null } } | undefined;
      return sizes?.thumbnail?.url || url;
    },
    imageSizes: [
      {
        name: "thumbnail",
        width: 480,
        height: 480,
        position: "centre",
      },
      {
        name: "card",
        width: 960,
        height: undefined,
        position: "centre",
      },
      {
        name: "hero",
        width: 1920,
        height: undefined,
        position: "centre",
      },
    ],
  },
  fields: [
    {
      name: "sizeGuide",
      type: "ui", // help text only, nothing is stored
      admin: {
        disableListColumn: true,
        components: { Field: "/components/admin/PhotoSize#PhotoSizeGuide" },
      },
    },
    {
      name: "alt",
      label: "Photo description",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: "Say what is in the photo. Helps Google and visitors who use screen readers.",
      },
    },
    {
      name: "credit",
      type: "text",
      admin: { hidden: true }, // not shown on the website yet
    },
  ],
};

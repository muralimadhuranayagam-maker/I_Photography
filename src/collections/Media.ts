import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  admin: {
    group: "Media & Assets",
    description: "Upload wedding photographs, album covers, and hero slides. Stored in Cloudinary when configured.",
    defaultColumns: ["filename", "alt", "credit", "updatedAt"],
  },
  upload: {
    staticDir: "public/media",
    mimeTypes: ["image/*"],
    adminThumbnail: "thumbnail",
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
      name: "alt",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: "Describe what is visible in the photograph for accessibility and SEO.",
      },
    },
    {
      name: "credit",
      type: "text",
      admin: {
        description: "Photographer credit (used for placeholder attribution or studio credit).",
      },
    },
  ],
};

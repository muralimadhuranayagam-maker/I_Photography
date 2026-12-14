import type { CollectionConfig } from "payload";

export const Albums: CollectionConfig = {
  slug: "albums",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "city", "featured", "published"],
    group: "Portfolio",
    description: "Curated wedding & celebration stories with dedicated /portfolio/[slug] pages.",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
    },
    {
      name: "eventType",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: "e.g. Traditional Brahmin Wedding, Destination Pre-Wedding",
      },
    },
    {
      name: "venue",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "city",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "date",
      type: "text",
      required: true,
      admin: {
        description: "e.g. December 2025",
      },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
      localized: true,
      admin: {
        description: "Short muted subtitle shown next to 'The story.'",
      },
    },
    {
      name: "story",
      type: "richText",
      localized: true,
    },
    {
      name: "gallery",
      type: "array",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
        },
        {
          name: "caption",
          type: "text",
          localized: true,
        },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "published",
      type: "checkbox",
      defaultValue: true,
    },
    {
      name: "seoTitle",
      type: "text",
      localized: true,
    },
    {
      name: "seoDescription",
      type: "textarea",
      localized: true,
    },
  ],
};

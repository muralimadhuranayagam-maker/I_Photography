import type { CollectionConfig } from "payload";

export const Photos: CollectionConfig = {
  slug: "photos",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "location", "category", "order", "showOnHomeGrid"],
    group: "Portfolio",
    description: "Individual photographs displayed in the home page masonry grid and slideshow.",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "location",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
    },
    {
      name: "album",
      type: "relationship",
      relationTo: "albums",
      admin: {
        description: "Optional: link this frame to a full album story page.",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "alt",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "credit",
      type: "text",
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      required: true,
    },
    {
      name: "showOnHomeGrid",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};

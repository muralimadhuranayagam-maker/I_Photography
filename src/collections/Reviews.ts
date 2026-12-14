import type { CollectionConfig } from "payload";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "coupleNames",
    defaultColumns: ["coupleNames", "weddingType", "venue", "rating", "order"],
    group: "Studio Content",
    description: "Client love stories and verified reviews.",
  },
  fields: [
    {
      name: "coupleNames",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "weddingType",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "venue",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "quote",
      type: "textarea",
      required: true,
      localized: true,
    },
    {
      name: "rating",
      type: "number",
      min: 1,
      max: 5,
      defaultValue: 5,
      required: true,
    },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      required: true,
    },
  ],
};

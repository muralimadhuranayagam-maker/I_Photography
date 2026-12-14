import type { CollectionConfig } from "payload";

export const Categories: CollectionConfig = {
  slug: "categories",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "order"],
    group: "Portfolio",
    description: "Portfolio filter categories (e.g. Weddings, Pre-wedding, Haldi & Rituals).",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description: "URL-friendly identifier, e.g. weddings, pre-wedding, haldi-rituals",
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      required: true,
    },
  ],
};

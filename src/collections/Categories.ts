import type { CollectionConfig } from "payload";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Category", plural: "Categories" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "order"],
    group: "Portfolio",
    description: "The filter buttons above your portfolio, such as Weddings or Baby shower.",
  },
  fields: [
    {
      name: "name",
      label: "Category name",
      type: "text",
      required: true,
      localized: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "slug",
          label: "Short name for links",
          type: "text",
          required: true,
          unique: true,
          admin: {
            width: "50%",
            description: "Small letters and dashes only, e.g. pre-wedding",
          },
        },
        {
          name: "order",
          label: "Position",
          type: "number",
          defaultValue: 0,
          required: true,
          admin: { width: "50%", description: "Lower numbers appear first." },
        },
      ],
    },
  ],
};

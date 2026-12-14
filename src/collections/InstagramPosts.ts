import type { CollectionConfig } from "payload";

export const InstagramPosts: CollectionConfig = {
  slug: "instagram-posts",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "caption",
    defaultColumns: ["caption", "order", "visible"],
    group: "Studio Content",
    description: "Manual 6-tile Instagram showcase grid.",
  },
  fields: [
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "postUrl",
      type: "text",
      required: true,
    },
    {
      name: "caption",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      required: true,
    },
    {
      name: "visible",
      type: "checkbox",
      defaultValue: true,
      required: true,
    },
  ],
};

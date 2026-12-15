import type { CollectionConfig } from "payload";

export const InstagramPosts: CollectionConfig = {
  slug: "instagram-posts",
  labels: { singular: "Instagram photo", plural: "Instagram photos" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "caption",
    defaultColumns: ["caption", "image", "order", "visible"],
    group: "Website content",
    hidden: true, // the homepage has no Instagram section at the moment
    description: "The row of Instagram photos near the bottom of your homepage.",
  },
  fields: [
    {
      name: "image",
      label: "Photo",
      type: "upload",
      relationTo: "media",
      required: true,
      displayPreview: true,
    },
    {
      name: "caption",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "postUrl",
      label: "Link to the Instagram post",
      type: "text",
      required: true,
      admin: { placeholder: "https://www.instagram.com/p/..." },
    },
    {
      name: "visible",
      label: "Show on website",
      type: "checkbox",
      defaultValue: true,
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "order",
      label: "Position",
      type: "number",
      defaultValue: 0,
      required: true,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
  ],
};

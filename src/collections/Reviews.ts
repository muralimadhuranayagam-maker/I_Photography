import type { CollectionConfig } from "payload";
import { photoSizeNote } from "../lib/photo-guide";

export const Reviews: CollectionConfig = {
  slug: "reviews",
  labels: { singular: "Review", plural: "Reviews" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "coupleNames",
    defaultColumns: ["coupleNames", "avatar", "weddingType", "venue", "rating"],
    group: "Website content",
    description: "Kind words from your clients, shown on the homepage.",
  },
  fields: [
    {
      name: "coupleNames",
      label: "Client names",
      type: "text",
      required: true,
      localized: true,
      admin: { placeholder: "e.g. Priya & Arjun" },
    },
    {
      type: "row",
      fields: [
        {
          name: "weddingType",
          label: "Type of event",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%" },
        },
        {
          name: "venue",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "quote",
      label: "What they said",
      type: "textarea",
      required: true,
      localized: true,
    },
    {
      name: "avatar",
      label: "Couple photo",
      type: "upload",
      relationTo: "media",
      displayPreview: true,
      admin: {
        components: {
          Cell: "/components/admin/ListCells#PhotoCell",
          beforeInput: [photoSizeNote("review")],
        },
        description: "Optional. Shown as a polaroid beside the review.",
      },
    },
    {
      name: "rating",
      label: "Star rating (1 to 5)",
      type: "number",
      min: 1,
      max: 5,
      defaultValue: 5,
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

import type { CollectionConfig } from "payload";
import { photoSizeNote } from "../lib/photo-guide";

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "title",
    defaultColumns: ["title", "image", "eyebrow", "order"],
    group: "Website content",
    description: "What you offer, shown in the Services section of your homepage.",
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "title",
          label: "Service name",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%" },
        },
        {
          name: "eyebrow",
          label: "Small heading above the name",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      localized: true,
    },
    {
      name: "image",
      label: "Photo",
      type: "upload",
      relationTo: "media",
      required: true,
      displayPreview: true,
      admin: {
        components: {
          Cell: "/components/admin/ListCells#PhotoCell",
          beforeInput: [photoSizeNote("service")],
        },
      },
    },
    {
      name: "inclusions",
      label: "What’s included",
      labels: { singular: "Item", plural: "Items" },
      type: "array",
      required: true,
      fields: [
        {
          name: "item",
          label: "Included item",
          type: "text",
          required: true,
          localized: true,
        },
      ],
    },
    {
      name: "order",
      label: "Position",
      type: "number",
      defaultValue: 0,
      required: true,
      admin: { position: "sidebar", description: "Lower numbers appear first." },
    },
    {
      name: "eventTypeKey",
      label: "Event type on booking form",
      type: "text",
      admin: {
        position: "sidebar",
        description:
          "Chosen automatically when a visitor clicks Enquire. Use one of: Wedding, Pre-wedding, Haldi/Sangeet, Baby shower, Birthday, Bridal portraits, Other.",
      },
    },
  ],
};

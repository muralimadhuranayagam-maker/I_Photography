import type { CollectionConfig } from "payload";

export const Services: CollectionConfig = {
  slug: "services",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "eyebrow", "order"],
    group: "Studio Content",
    description: "Bespoke wedding & photography experience collections.",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "title",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      localized: true,
    },
    {
      name: "inclusions",
      type: "array",
      required: true,
      fields: [
        {
          name: "item",
          type: "text",
          required: true,
          localized: true,
        },
      ],
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "eventTypeKey",
      type: "text",
      admin: {
        description: "Pre-fills the Contact form Event Type when clicking 'Book this experience'.",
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

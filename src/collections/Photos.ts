import type { CollectionConfig } from "payload";
import { photoSizeNote } from "../lib/photo-guide";

export const Photos: CollectionConfig = {
  slug: "photos",
  labels: { singular: "Homepage photo", plural: "Homepage photos" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "title",
    defaultColumns: ["title", "image", "location", "category", "order", "showOnHomeGrid"],
    group: "Portfolio",
    description: "Single photos shown in the gallery and slideshow on your homepage.",
  },
  fields: [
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
          beforeInput: [photoSizeNote("homepagePhoto")],
        },
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%" },
        },
        {
          name: "location",
          type: "text",
          required: true,
          localized: true,
          admin: { width: "50%", placeholder: "e.g. Mahabalipuram" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "category",
          type: "relationship",
          relationTo: "categories",
          required: true,
          admin: { components: { Cell: "/components/admin/ListCells#LinkedNameCell" }, width: "50%" },
        },
        {
          name: "album",
          label: "Linked album",
          type: "relationship",
          relationTo: "albums",
          admin: {
            width: "50%",
            description: "Optional. Lets visitors open the full album from this photo.",
          },
        },
      ],
    },
    {
      name: "alt",
      label: "Photo description",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: "Say what is in the photo. Helps Google and visitors who use screen readers.",
      },
    },
    {
      name: "showOnHomeGrid",
      label: "Show on homepage",
      type: "checkbox",
      defaultValue: true,
      admin: { components: { Cell: "/components/admin/ListCells#YesNoCell" }, position: "sidebar" },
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
      name: "credit",
      type: "text",
      admin: { hidden: true }, // not shown on the website yet
    },
  ],
};

import type { CollectionConfig } from "payload";
import { photoSizeNote } from "../lib/photo-guide";

export const Albums: CollectionConfig = {
  slug: "albums",
  labels: { singular: "Album", plural: "Albums" },
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "title",
    defaultColumns: ["title", "coverImage", "category", "city", "featured", "published"],
    group: "Portfolio",
    description: "Full wedding and event stories. Each album gets its own page on your website.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Details",
          description: "The basic facts about this event.",
          fields: [
            {
              name: "title",
              label: "Album title",
              type: "text",
              required: true,
              localized: true,
              admin: { placeholder: "e.g. Temple Majesty" },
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
                  name: "eventType",
                  label: "Type of event",
                  type: "text",
                  required: true,
                  localized: true,
                  admin: { width: "50%", placeholder: "e.g. Traditional Brahmin Wedding" },
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "venue",
                  type: "text",
                  required: true,
                  localized: true,
                  admin: { width: "50%" },
                },
                {
                  name: "city",
                  type: "text",
                  required: true,
                  localized: true,
                  admin: { width: "50%" },
                },
              ],
            },
            {
              name: "date",
              label: "Month and year",
              type: "text",
              required: true,
              admin: { placeholder: "e.g. December 2025" },
            },
          ],
        },
        {
          label: "Photos",
          description: "The cover shows on the portfolio page. The gallery shows inside the album.",
          fields: [
            {
              name: "coverImage",
              label: "Cover photo",
              type: "upload",
              relationTo: "media",
              required: true,
              displayPreview: true,
              admin: {
                components: {
                  Cell: "/components/admin/ListCells#PhotoCell",
                  beforeInput: [photoSizeNote("albumCover")],
                },
              },
            },
            {
              name: "gallery",
              label: "Gallery photos",
              labels: { singular: "Photo", plural: "Photos" },
              type: "array",
              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: "/components/admin/PhotoRowLabel#PhotoRowLabel",
                  Description: photoSizeNote(
                    "albumGallery",
                    "Drag the handle on the left to change the order.",
                  ),
                },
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
                  localized: true,
                },
              ],
            },
          ],
        },
        {
          label: "Story",
          description: "What visitors read on the album page.",
          fields: [
            {
              name: "summary",
              label: "Short introduction",
              type: "textarea",
              required: true,
              localized: true,
              admin: {
                description: "One or two sentences shown beside “The story.”",
              },
            },
            {
              name: "story",
              label: "Full story",
              type: "richText",
              localized: true,
            },
          ],
        },
      ],
    },
    {
      name: "published",
      label: "Show on website",
      type: "checkbox",
      defaultValue: true,
      admin: { components: { Cell: "/components/admin/ListCells#YesNoCell" }, position: "sidebar", description: "Untick to hide this album from visitors." },
    },
    {
      name: "featured",
      label: "Feature this album",
      type: "checkbox",
      defaultValue: false,
      admin: { components: { Cell: "/components/admin/ListCells#YesNoCell" }, position: "sidebar", description: "Featured albums are listed first." },
    },
    {
      name: "slug",
      label: "Page address",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
        placeholder: "temple-majesty",
        description: "The end of the album’s web link. Small letters and dashes only.",
      },
    },
    // Not shown on the website yet, so hidden here to keep the form simple
    { name: "seoTitle", type: "text", localized: true, admin: { hidden: true } },
    { name: "seoDescription", type: "textarea", localized: true, admin: { hidden: true } },
  ],
};

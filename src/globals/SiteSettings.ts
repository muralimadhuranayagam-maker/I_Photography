import type { GlobalConfig } from "payload";
import { photoSizeNote } from "../lib/photo-guide";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    group: "Settings",
    description: "Your contact details, homepage photos and social links.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contact details",
          description: "Shown in the Contact section, footer and WhatsApp buttons.",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "phone",
                  label: "Phone number",
                  type: "text",
                  defaultValue: "+91 78069 96699",
                  admin: { width: "50%" },
                },
                {
                  name: "whatsappNumber",
                  label: "WhatsApp number",
                  type: "text",
                  defaultValue: "917806996699",
                  admin: {
                    width: "50%",
                    description: "Numbers only, starting with 91. No spaces or +.",
                  },
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "email",
                  label: "Email shown on website",
                  type: "email",
                  defaultValue: "hello@iraiphotography.com",
                  admin: { width: "50%" },
                },
                {
                  name: "bookingNotifyEmail",
                  label: "Send booking alerts to",
                  type: "email",
                  defaultValue: "hello@iraiphotography.com",
                  access: { read: ({ req }) => Boolean(req.user) },
                  admin: {
                    width: "50%",
                    description: "Private. Visitors never see this address on the website.",
                  },
                },
              ],
            },
            {
              name: "studioAddress",
              label: "Studio address",
              type: "text",
              localized: true,
              defaultValue: "Poes Garden, Chennai, Tamil Nadu 600086",
            },
            {
              name: "studioHours",
              label: "Opening hours",
              type: "text",
              localized: true,
              defaultValue: "Mon – Sat 9:30 AM – 7:30 PM IST",
            },
          ],
        },
        {
          label: "Section photos",
          description: "Large photos behind and beside your homepage sections. Leave one empty to keep the sample photo.",
          fields: [
            {
              name: "sectionImages",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                {
                  name: "aboutCover",
                  label: "About: full-screen opening photo",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("aboutCover")] } },
                },
                {
                  name: "aboutPortrait",
                  label: "About: owner's portrait",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("aboutPortrait")] } },
                },
                {
                  name: "aboutDetail",
                  label: "About: small photo beside the owner",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("aboutDetail")] } },
                },
                {
                  name: "portfolioBand",
                  label: "Portfolio: dark title band",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("portfolioBand")] } },
                },
                {
                  name: "bookingBackdrop",
                  label: "Booking: background photo",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("bookingBackdrop")] } },
                },
                {
                  name: "whyFeature",
                  label: "Why IPhotographz: side photo",
                  type: "upload",
                  relationTo: "media",
                  admin: { components: { beforeInput: [photoSizeNote("whyFeature")] } },
                },
              ],
            },
          ],
        },
        {
          label: "Social links",
          description: "Paste the full link to each of your pages.",
          fields: [
            {
              name: "instagramUrl",
              label: "Instagram link",
              type: "text",
              defaultValue: "[INSTAGRAM_URL]",
            },
            {
              type: "row",
              fields: [
                {
                  name: "youtubeUrl",
                  label: "YouTube link",
                  type: "text",
                  defaultValue: "[YOUTUBE_URL]",
                  admin: { width: "50%" },
                },
                {
                  name: "facebookUrl",
                  label: "Facebook link",
                  type: "text",
                  defaultValue: "[FACEBOOK_URL]",
                  admin: { width: "50%" },
                },
              ],
            },
          ],
        },
      ],
    },
    // The current homepage design does not use these, so they are hidden here. Their data is kept.
    {
      name: "ribbonText",
      type: "text",
      localized: true,
      defaultValue: "Now reserving 2026 – 2027 wedding dates.",
      admin: { hidden: true },
    },
    {
      name: "heroSlides",
      type: "array",
      admin: { hidden: true },
      fields: [
        { name: "image", type: "upload", relationTo: "media", required: true },
        { name: "alt", type: "text", required: true, localized: true },
        { name: "caption", type: "text", localized: true },
      ],
    },
    {
      name: "stats",
      type: "group",
      admin: { hidden: true },
      fields: [
        { name: "weddingsCount", type: "text", defaultValue: "500+" },
        { name: "yearsCount", type: "text", defaultValue: "10+" },
        { name: "ratingScore", type: "text", defaultValue: "5.0" },
        { name: "praisePercent", type: "text", defaultValue: "100%" },
      ],
    },
    {
      name: "instagramHandle",
      type: "text",
      defaultValue: "[INSTAGRAM_HANDLE]",
      admin: { hidden: true },
    },
  ],
};

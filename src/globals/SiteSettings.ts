import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
  },
  admin: {
    group: "System",
    description: "Global studio contact details, hero slides, stats, and social links.",
  },
  fields: [
    {
      name: "ribbonText",
      type: "text",
      localized: true,
      defaultValue: "Now reserving 2026 – 2027 wedding dates.",
    },
    {
      name: "heroSlides",
      type: "array",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
        },
        {
          name: "alt",
          type: "text",
          required: true,
          localized: true,
        },
        {
          name: "caption",
          type: "text",
          localized: true,
        },
      ],
    },
    {
      name: "sectionImages",
      type: "group",
      label: "Homepage section photos",
      admin: {
        description:
          "Photos for the About and Why sections. Leave empty to keep the placeholder photo.",
      },
      fields: [
        { name: "aboutCover", label: "About — full-screen opening photo", type: "upload", relationTo: "media" },
        { name: "aboutPortrait", label: "About — portrait", type: "upload", relationTo: "media" },
        { name: "aboutDetail", label: "About — small detail photo", type: "upload", relationTo: "media" },
        { name: "portfolioBand", label: "Portfolio — dark title band photo", type: "upload", relationTo: "media" },
        { name: "bookingBackdrop", label: "Booking — background photo", type: "upload", relationTo: "media" },
        { name: "whyFeature", label: "Why IPhotographz — side photo", type: "upload", relationTo: "media" },
      ],
    },
    {
      name: "stats",
      type: "group",
      fields: [
        { name: "weddingsCount", type: "text", defaultValue: "500+" },
        { name: "yearsCount", type: "text", defaultValue: "10+" },
        { name: "ratingScore", type: "text", defaultValue: "5.0" },
        { name: "praisePercent", type: "text", defaultValue: "100%" },
      ],
    },
    {
      name: "whatsappNumber",
      type: "text",
      defaultValue: "917806996699",
      admin: { description: "Digits with country code, e.g. 919876543210" },
    },
    {
      name: "phone",
      type: "text",
      defaultValue: "+91 78069 96699",
    },
    {
      name: "email",
      type: "email",
      defaultValue: "hello@iraiphotography.com",
    },
    {
      name: "studioAddress",
      type: "text",
      localized: true,
      defaultValue: "Poes Garden, Chennai, Tamil Nadu 600086",
    },
    {
      name: "studioHours",
      type: "text",
      localized: true,
      defaultValue: "Mon – Sat 9:30 AM – 7:30 PM IST",
    },
    {
      name: "instagramHandle",
      type: "text",
      defaultValue: "[INSTAGRAM_HANDLE]",
    },
    {
      name: "instagramUrl",
      type: "text",
      defaultValue: "[INSTAGRAM_URL]",
    },
    {
      name: "youtubeUrl",
      type: "text",
      defaultValue: "[YOUTUBE_URL]",
    },
    {
      name: "facebookUrl",
      type: "text",
      defaultValue: "[FACEBOOK_URL]",
    },
    {
      name: "bookingNotifyEmail",
      type: "email",
      defaultValue: "hello@iraiphotography.com",
    },
  ],
};

import type { CollectionConfig } from "payload";

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => true,
    update: ({ req }) => req.user?.role === "admin",
    delete: ({ req }) => req.user?.role === "admin",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "eventType", "eventDate", "phone", "status", "createdAt"],
    group: "Bookings",
    description: "Client booking enquiries submitted from the website.",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "phone",
      type: "text",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "email",
      type: "email",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "eventType",
      type: "text",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "budget",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "eventDate",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "venue",
      type: "text",
      admin: { readOnly: true },
    },
    {
      name: "message",
      type: "textarea",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "locale",
      type: "select",
      defaultValue: "en",
      options: [
        { label: "English", value: "en" },
        { label: "Tamil", value: "ta" },
      ],
      admin: { readOnly: true },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Booked", value: "booked" },
      ],
      required: true,
    },
  ],
};

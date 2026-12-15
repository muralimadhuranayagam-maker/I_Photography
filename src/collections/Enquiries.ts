import type { CollectionConfig } from "payload";

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  labels: { singular: "Enquiry", plural: "Enquiries" },
  access: {
    read: ({ req }) => Boolean(req.user),
    // Only the booking form creates enquiries (its server action bypasses this rule),
    // so there is no "add" button here and no public API to spam.
    create: () => false,
    update: ({ req }) => req.user?.role === "admin",
    delete: ({ req }) => req.user?.role === "admin",
  },
  admin: {
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "status", "eventType", "eventDate", "phone", "createdAt"],
    group: "Bookings",
    description: "Messages sent from the booking form on your website.",
  },
  defaultSort: "-createdAt",
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          admin: { readOnly: true, width: "50%" },
        },
        {
          name: "phone",
          type: "text",
          required: true,
          admin: { readOnly: true, width: "50%" },
        },
      ],
    },
    {
      name: "email",
      type: "email",
      required: true,
      admin: { readOnly: true },
    },
    {
      type: "row",
      fields: [
        {
          name: "eventType",
          label: "Event",
          type: "text",
          required: true,
          admin: { readOnly: true, width: "50%" },
        },
        {
          name: "eventDate",
          label: "Event date",
          type: "text",
          admin: { readOnly: true, width: "50%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "venue",
          type: "text",
          admin: { readOnly: true, width: "50%" },
        },
        {
          name: "budget",
          type: "text",
          admin: { readOnly: true, width: "50%" },
        },
      ],
    },
    {
      name: "message",
      label: "Their message",
      type: "textarea",
      required: true,
      admin: { readOnly: true, rows: 6 },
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
      admin: {
        position: "sidebar",
        description: "Change this as you talk to the client, then click Save.",
        components: { Cell: "/components/admin/StatusCell#StatusCell" },
      },
    },
    {
      name: "locale",
      label: "Language they used",
      type: "select",
      defaultValue: "en",
      options: [
        { label: "English", value: "en" },
        { label: "Tamil", value: "ta" },
      ],
      admin: { readOnly: true, position: "sidebar" },
    },
  ],
};

import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Team login", plural: "Team logins" },
  auth: true,
  admin: {
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: "Settings",
    description: "People who can sign in to this studio panel.",
  },
  fields: [
    {
      name: "name",
      label: "Full name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      label: "Access level",
      type: "select",
      defaultValue: "admin",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Content editor", value: "editor" },
      ],
      required: true,
      admin: {
        description: "Only admins can update or delete booking enquiries.",
      },
    },
  ],
};

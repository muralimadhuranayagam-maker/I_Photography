import type { GlobalConfig } from "payload";
import { DEFAULT_STRIP_CURVE, STRIP_CURVES } from "../lib/strip-curves";

export const ScrollDesign: GlobalConfig = {
  slug: "scroll-design",
  label: "Scroll design",
  access: {
    read: () => true,
  },
  admin: {
    hideAPIURL: true,
    group: "Settings",
    description: "How the moving photo strip in the About section looks on your website.",
    components: {
      elements: {
        SaveButton: { path: "@payloadcms/ui#SaveButton", clientProps: { label: "Apply" } },
      },
    },
  },
  fields: [
    {
      name: "curve",
      label: "Choose a scroll design",
      type: "select",
      required: true,
      defaultValue: DEFAULT_STRIP_CURVE,
      options: STRIP_CURVES.map(({ value, label }) => ({ value, label })),
      admin: {
        components: { Field: "/components/admin/CurvePicker#CurvePicker" },
      },
    },
  ],
};

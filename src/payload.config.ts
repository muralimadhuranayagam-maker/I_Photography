import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { cloudinaryStorage } from "payload-storage-cloudinary";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Categories } from "./collections/Categories";
import { Albums } from "./collections/Albums";
import { Photos } from "./collections/Photos";
import { Services } from "./collections/Services";
import { Reviews } from "./collections/Reviews";
import { InstagramPosts } from "./collections/InstagramPosts";
import { Enquiries } from "./collections/Enquiries";
import { ScrollDesign } from "./globals/ScrollDesign";
import { SiteSettings } from "./globals/SiteSettings";
import { globalRefreshesSite, refreshesSite } from "./hooks/refreshSite";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const hasCloudinary =
  Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
  Boolean(process.env.CLOUDINARY_API_KEY) &&
  Boolean(process.env.CLOUDINARY_API_SECRET);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "— IPhotographz Studio",
    },
    theme: "light", // the panel is styled to match the website, which is light
    components: {
      graphics: {
        Logo: "/components/admin/Brand#LoginBrand",
        Icon: "/components/admin/Brand#BrandIcon",
      },
      beforeNavLinks: ["/components/admin/NavTop#NavTop"],
      afterNavLinks: ["/components/admin/NavBottom#NavBottom"],
      views: {
        dashboard: { Component: "/components/admin/Dashboard#Dashboard" },
      },
    },
  },
  collections: [
    // The admin menu follows this order
    Enquiries,
    refreshesSite(Albums),
    refreshesSite(Photos),
    refreshesSite(Categories),
    refreshesSite(Media),
    refreshesSite(Services),
    refreshesSite(Reviews),
    refreshesSite(InstagramPosts),
    Users,
  ],
  globals: [globalRefreshesSite(SiteSettings), globalRefreshesSite(ScrollDesign)],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "dev-secret-change-me",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "தமிழ் (Tamil)", code: "ta" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  i18n: {
    translations: {
      en: {
        general: {
          locale: "Editing language",
          createNew: "Add new",
          createdAt: "Added on",
          updatedAt: "Last changed",
        },
        upload: { bulkUpload: "Upload many at once" },
      },
    },
  },
  sharp,
  plugins: hasCloudinary
    ? [
        cloudinaryStorage({
          cloudConfig: {
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
          },
          collections: {
            media: {
              folder: "irai-photographz",
              deleteFromCloudinary: true,
            },
          },
        }),
      ]
    : [],
});

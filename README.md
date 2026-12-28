# IRAI Photographz — Official Website & Studio CMS

> **"Ordinary Stays Out"** — Luxury wedding photography studio in Poes Garden, Chennai, covering South India and destination weddings worldwide.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion, Lenis, Yet Another React Lightbox, react-hook-form + zod, `next-intl` (English `/` + Tamil `/ta`), Resend + React Email, and Payload CMS 3 (`/admin`) with PostgreSQL and Cloudinary media storage.

---

## Features
- **Apple UI + Liquid Glass Design System** (`/styleguide`): Light `#f5f5f7` surfaces, rounded `22px` cards, two-tone headlines, and reusable `<GlassButton>` / `<GlassIconButton>` components with translucent backdrop blur, specular top sheen, cursor-following light, and Chromium SVG refraction.
- **Full Bilingual Support (`EN | த`)**: `next-intl` routing (`/` = English, `/ta` = Tamil with `Noto Sans Tamil`), localized Payload CMS content, `hreflang` alternates, and `TRANSLATION_REVIEW.md`.
- **Interactive Portfolio & Albums**: Category segmented control with Motion `layoutId`, CSS masonry gallery, `localStorage` favorites, fullscreen lightbox with zoom/slideshow/thumbnails, plus dedicated `/portfolio` and `/portfolio/[slug]` story pages.
- **Concierge Booking & Resend Emails**: Validated booking form with IP rate-limiting, honeypot protection, Payload `Enquiries` persistence, studio notification email, and EN/TA client auto-reply.
- **Payload CMS 3 Studio (`/admin`)**: Manage Categories, Albums, Photos, Services, Reviews, Instagram Posts, Enquiries, and global Site Settings (contact numbers, WhatsApp, hero slides, social URLs).

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | For CMS/DB | PostgreSQL connection string (`postgresql://user:pass@host:5432/db`) |
| `PAYLOAD_SECRET` | Yes | Random secret (32+ characters) for Payload CMS auth & sessions |
| `CLOUDINARY_CLOUD_NAME` | For cloud media | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For cloud media | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For cloud media | Cloudinary API secret |
| `RESEND_API_KEY` | For booking emails | Resend API key |
| `BOOKING_NOTIFY_EMAIL` | For booking emails | Studio recipient email for incoming booking enquiries |
| `EMAIL_FROM` | For booking emails | Sender email (defaults to `onboarding@resend.dev`) |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production domain (e.g. `https://iraiphotography.com`) |

> **Resend Sender Note:** Until your custom domain is verified in Resend, leave `EMAIL_FROM=onboarding@resend.dev`. Resend's sandbox sender can only deliver to the Resend account owner's verified email address. Once your domain DNS is verified in Resend, update `EMAIL_FROM` to your domain address (e.g. `concierge@iraiphotography.com`).

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Configure environment variables
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL, PAYLOAD_SECRET, Cloudinary, and Resend keys

# 3. Run development server
npm run dev
```

Visit:
- **Home (EN):** `http://localhost:3000`
- **Home (Tamil):** `http://localhost:3000/ta`
- **Portfolio Albums:** `http://localhost:3000/portfolio`
- **Design System Styleguide:** `http://localhost:3000/styleguide`
- **Payload CMS Admin:** `http://localhost:3000/admin`

*(Note: When `DATABASE_URL` is not yet connected, the frontend gracefully falls back to local curated data so all pages remain previewable.)*

---

## Seeding & Clearing Placeholder Media

Once `DATABASE_URL` and Cloudinary credentials are set in `.env.local`:

```bash
# Download free Unsplash wedding/celebration photos, upload to Cloudinary via Payload Media,
# and populate Categories, Albums, Photos (59 frames), Services, Reviews, Instagram & SiteSettings (EN + TA):
npm run seed

# Remove all placeholder seeded content when ready to upload real studio photography
# (preserves Users and client Enquiries):
npm run seed:clear
```

---

## Verification Scripts

```bash
npx tsc --noEmit
npm run lint
npm run build
```

<!-- AUTODOC:START -->
## Project documentation

> Generated from the source code by RepoDocs. Descriptions come from names, comments and code facts; no AI was used.
> Text between the AUTODOC markers is replaced on every update.

### Overview

This repository contains 1 project, written in TypeScript, JavaScript, CSS and HTML. It has 189 functions and offers 5 API endpoints.

### Architecture

| Project | Type | Framework or language | Uses projects | Purpose |
|---|---|---|---|---|
| I\_Photography | Node.js | TypeScript, CSS, JavaScript, HTML |  | 149 modules, 189 functions, 5 API endpoints. |

### Setup

```
npm install
npm run dev
npm run build
npm run start
```

**Packages:** `@hookform/resolvers ^7.0.13`, `@payloadcms/db-postgres ^3.96.0`, `@payloadcms/next ^3.96.0`, `@payloadcms/richtext-lexical ^3.96.0`, `@react-email/components ^1.0.12`, `@react-three/drei ^10.7.9`, `@react-three/fiber ^9.8.2`, `@tailwindcss/turbopack 4.3.3`, `@types/node ^20`, `@types/react ^19`, `@types/react-dom ^19`, `@types/three ^0.187.0`, `class-variance-authority ^0.7.1`, `cloudinary ^2.11.0`, `clsx ^2.1.1`, `eslint ^10`, `eslint-config-next 16.5.1`, `graphql ^16.15.0`, `lenis ^1.3.30`, `lucide-react ^1.90.0`, `motion ^15.0.2`, `next 16.5.1`, `next-intl ^4.17.2`, `payload ^3.96.0`, `payload-storage-cloudinary ^1.3.0`, `react 19.3.1`, `react-dom 19.3.1`, `react-hook-form ^7.93.0`, `resend ^6.43.2`, `sharp ^0.35.6`, `tailwind-merge ^3.7.3`, `tailwindcss 4.3.3`, `three ^0.187.0`, `tsx ^4.23.15`, `typescript ^5`, `yet-another-react-lightbox ^3.33.1`, `zod ^4.6.7`

### API endpoints

| Method | Route | Code |
|---|---|---|
| GET | `/api/[...slug]` | [route.ts:12](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L12) |
| POST | `/api/[...slug]` | [route.ts:13](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L13) |
| DELETE | `/api/[...slug]` | [route.ts:14](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L14) |
| PATCH | `/api/[...slug]` | [route.ts:15](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L15) |
| PUT | `/api/[...slug]` | [route.ts:16](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L16) |

### Modules and functions

#### I\_Photography

<details>
<summary><b>eslint.config.mjs</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([eslint.config.mjs:5](eslint.config.mjs#L5-L16))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>hero-prototype/index.html</b> (file)</summary>

File.

- `index.html` ([index.html:1](hero-prototype/index.html#L1-L231))
  <br>HTML file with 231 lines.

</details>

<details>
<summary><b>next.config.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([next.config.ts:5](next.config.ts#L5-L31))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/gimbal-demo/page.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `async function GimbalDemoPage({ params, }: { params: Promise<{ locale: string }>; })` ([page.tsx:5](src/app/%28frontend%29/%5Blocale%5D/gimbal-demo/page.tsx#L5-L13))
  <br>Gimbal demo page (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string }>; }`

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/layout.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function generateStaticParams()` ([layout.tsx:51](src/app/%28frontend%29/%5Blocale%5D/layout.tsx#L51-L53))
  <br>Generate static params (from its name).
- `async function generateMetadata({ params, }: { params: Promise<{ locale: string }>; }): Promise<Metadata>` ([layout.tsx:55](src/app/%28frontend%29/%5Blocale%5D/layout.tsx#L55-L98))
  <br>Generate metadata (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string }>; }`
  <br>**Result:** `Promise<Metadata>`
- `async function LocaleLayout({ children, params, }: { children: React.ReactNode; params: Promise<{ locale: string }>; })` ([layout.tsx:120](src/app/%28frontend%29/%5Blocale%5D/layout.tsx#L120-L181))
  <br>Locale layout (from its name).
  <br>**Inputs:** `{ children, params, }: { children: React.ReactNode; params: Promise<{ locale: string }>; }`
- `Code that runs when the file is loaded` ([layout.tsx:11](src/app/%28frontend%29/%5Blocale%5D/layout.tsx#L11-L118))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/page.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `async function LocaleHomePage({ params, }: { params: Promise<{ locale: string }>; })` ([page.tsx:7](src/app/%28frontend%29/%5Blocale%5D/page.tsx#L7-L29))
  <br>Locale home page (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string }>; }`
  <br>**Uses:** `getSiteData`

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/portfolio/[slug]/page.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `async function generateMetadata({ params, }: { params: Promise<{ locale: string; slug: string }>; }): Promise<Metadata>` ([page.tsx:9](src/app/%28frontend%29/%5Blocale%5D/portfolio/%5Bslug%5D/page.tsx#L9-L50))
  <br>Generate metadata (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string; slug: string }>; }`
  <br>**Result:** `Promise<Metadata>`
  <br>**Uses:** `getAlbumBySlug`
- `async function AlbumDetailPage({ params, }: { params: Promise<{ locale: string; slug: string }>; })` ([page.tsx:52](src/app/%28frontend%29/%5Blocale%5D/portfolio/%5Bslug%5D/page.tsx#L52-L79))
  <br>Album detail page (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string; slug: string }>; }`
  <br>**Uses:** `getAlbumBySlug`, `getSiteData`

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/portfolio/page.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `async function generateMetadata({ params, }: { params: Promise<{ locale: string }>; }): Promise<Metadata>` ([page.tsx:8](src/app/%28frontend%29/%5Blocale%5D/portfolio/page.tsx#L8-L30))
  <br>Generate metadata (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string }>; }`
  <br>**Result:** `Promise<Metadata>`
- `async function PortfolioAlbumsPage({ params, }: { params: Promise<{ locale: string }>; })` ([page.tsx:32](src/app/%28frontend%29/%5Blocale%5D/portfolio/page.tsx#L32-L51))
  <br>Portfolio albums page (from its name).
  <br>**Inputs:** `{ params, }: { params: Promise<{ locale: string }>; }`
  <br>**Uses:** `getSiteData`

</details>

<details>
<summary><b>src/app/(frontend)/[locale]/styleguide/page.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function StyleguidePage()` ([page.tsx:43](src/app/%28frontend%29/%5Blocale%5D/styleguide/page.tsx#L43-L397))
  <br>Styleguide page (from its name).
- `Code that runs when the file is loaded` ([page.tsx:1](src/app/%28frontend%29/%5Blocale%5D/styleguide/page.tsx#L1-L41))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/(frontend)/globals.css</b> (file)</summary>

File.

- `globals.css` ([globals.css:1](src/app/%28frontend%29/globals.css#L1-L2027))
  <br>CSS file with 2027 lines.

</details>

<details>
<summary><b>src/app/(payload)/admin.css</b> (file)</summary>

File.

- `admin.css` ([admin.css:1](src/app/%28payload%29/admin.css#L1-L1156))
  <br>CSS file with 1156 lines.

</details>

<details>
<summary><b>src/app/(payload)/admin/[[...segments]]/not-found.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata>` ([not-found.tsx:15](src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/not-found.tsx#L15-L16))
  <br>Generate metadata (from its name).
  <br>**Inputs:** `{ params, searchParams }: Args`
  <br>**Result:** `Promise<Metadata>`
- `const NotFound = ({ params, searchParams }: Args)` ([not-found.tsx:18](src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/not-found.tsx#L18-L19))
  <br>Not found (from its name).
  <br>**Inputs:** `{ params, searchParams }: Args`

</details>

<details>
<summary><b>src/app/(payload)/admin/[[...segments]]/page.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata>` ([page.tsx:15](src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L15-L16))
  <br>Generate metadata (from its name).
  <br>**Inputs:** `{ params, searchParams }: Args`
  <br>**Result:** `Promise<Metadata>`
- `const Page = ({ params, searchParams }: Args)` ([page.tsx:18](src/app/%28payload%29/admin/%5B%5B...segments%5D%5D/page.tsx#L18-L19))
  <br>Page (from its name).
  <br>**Inputs:** `{ params, searchParams }: Args`

</details>

<details>
<summary><b>src/app/(payload)/admin/importMap.js</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([importMap.js:41](src/app/%28payload%29/admin/importMap.js#L41-L80))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/(payload)/api/[...slug]/route.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([route.ts:12](src/app/%28payload%29/api/%5B...slug%5D/route.ts#L12-L17))
  <br>Code that runs when the program or file starts. Handles `GET /api/[...slug]`, `POST /api/[...slug]`, `DELETE /api/[...slug]`, `PATCH /api/[...slug]` and `PUT /api/[...slug]`.

</details>

<details>
<summary><b>src/app/(payload)/layout.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const serverFunction: ServerFunctionClient = async function (args)` ([layout.tsx:29](src/app/%28payload%29/layout.tsx#L29-L36))
  <br>Server function (from its name).
  <br>**Inputs:** `args`
- `function Layout({ children }: Args)` ([layout.tsx:38](src/app/%28payload%29/layout.tsx#L38-L49))
  <br>Layout (from its name).
  <br>**Inputs:** `{ children }: Args`
- `Code that runs when the file is loaded` ([layout.tsx:11](src/app/%28payload%29/layout.tsx#L11-L23))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/actions/booking.ts</b> (file, 3 functions)</summary>

File with 3 functions.

- `function isRateLimited(ip: string): boolean` ([booking.ts:33](src/app/actions/booking.ts#L33-L43))
  <br>Is rate limited (from its name). Used by `submitBookingEnquiry`.
  <br>**Inputs:** `ip: string`
  <br>**Result:** `boolean`
- `async function sendEmail( label: string, send: () => Promise<{ error: unknown }> ): Promise<boolean>` ([booking.ts:46](src/app/actions/booking.ts#L46-L58))
  <br>Resend reports most failures in its result instead of throwing, so check both. Used by `submitBookingEnquiry`.
  <br>**Inputs:** `label: string`, `send: () => Promise<{ error: unknown }>`
  <br>**Result:** `Promise<boolean>`
- `async function submitBookingEnquiry(rawData: unknown): Promise<{ ok: boolean; errorCode?: "validation" | "rateLimit" | "generic"; }>` ([booking.ts:60](src/app/actions/booking.ts#L60-L194))
  <br>Submit booking enquiry (from its name). Used by `BookingSection`.
  <br>**Inputs:** `rawData: unknown`
  <br>**Result:** `Promise<{ ok: boolean; errorCode?: "validation" | "rateLimit" | "generic"; }>`
  <br>**Uses:** `isRateLimited`, `sendEmail`, `BookingNotifyEmail`, `ClientAutoReplyEmail`
- `Code that runs when the file is loaded` ([booking.ts:1](src/app/actions/booking.ts#L1-L31))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/app/robots.ts</b> (file, 1 function)</summary>

File with 1 function.

- `function robots(): MetadataRoute.Robots` ([robots.ts:3](src/app/robots.ts#L3-L17))
  <br>Robots (from its name).
  <br>**Result:** `MetadataRoute.Robots`

</details>

<details>
<summary><b>src/app/sitemap.ts</b> (file, 1 function)</summary>

File with 1 function.

- `function sitemap(): MetadataRoute.Sitemap` ([sitemap.ts:4](src/app/sitemap.ts#L4-L70))
  <br>Sitemap (from its name).
  <br>**Result:** `MetadataRoute.Sitemap`
  <br>**Uses:** `getFallbackAlbums`

</details>

<details>
<summary><b>src/collections/Albums.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([Albums.ts:8](src/collections/Albums.ts#L8))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Categories.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([Categories.ts:7](src/collections/Categories.ts#L7))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Enquiries.ts</b> (file, 4 functions)</summary>

File with 4 functions.

- `read: ({ req })` ([Enquiries.ts:7](src/collections/Enquiries.ts#L7))
  <br>Read (from its name).
  <br>**Inputs:** `{ req }`
- `create: ()` ([Enquiries.ts:10](src/collections/Enquiries.ts#L10))
  <br>Only the booking form creates enquiries (its server action bypasses this rule), so there is no "add" button here and no public API to spam.
- `update: ({ req })` ([Enquiries.ts:11](src/collections/Enquiries.ts#L11))
  <br>Update (from its name).
  <br>**Inputs:** `{ req }`
- `delete: ({ req })` ([Enquiries.ts:12](src/collections/Enquiries.ts#L12))
  <br>Delete (from its name).
  <br>**Inputs:** `{ req }`

</details>

<details>
<summary><b>src/collections/InstagramPosts.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([InstagramPosts.ts:7](src/collections/InstagramPosts.ts#L7))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Media.ts</b> (file, 2 functions)</summary>

File with 2 functions.

- `read: ()` ([Media.ts:8](src/collections/Media.ts#L8))
  <br>Read (from its name).
- `adminThumbnail: ({ doc })` ([Media.ts:23](src/collections/Media.ts#L23-L30))
  <br>Cloudinary makes the small square preview itself; local uploads use the stored thumbnail.
  <br>**Inputs:** `{ doc }`

</details>

<details>
<summary><b>src/collections/Photos.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([Photos.ts:8](src/collections/Photos.ts#L8))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Reviews.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([Reviews.ts:8](src/collections/Reviews.ts#L8))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Services.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([Services.ts:8](src/collections/Services.ts#L8))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/collections/Users.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([Users.ts:3](src/collections/Users.ts#L3-L36))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/HomePageClient.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `function EventParamReader({ onEvent, }: { onEvent: (eventType: string) => void; })` ([HomePageClient.tsx:38](src/components/HomePageClient.tsx#L38-L51))
  <br>Event param reader (from its name).
  <br>**Inputs:** `{ onEvent, }: { onEvent: (eventType: string) => void; }`
- `function HomePageClient({ settings, categories, albums, photos, services, reviews, }: HomePageClientProps)` ([HomePageClient.tsx:53](src/components/HomePageClient.tsx#L53-L127))
  <br>Home page client (from its name).
  <br>**Inputs:** `{ settings, categories, albums, photos, services, reviews, }: HomePageClientProps`
- `Code that runs when the file is loaded` ([HomePageClient.tsx:1](src/components/HomePageClient.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/Brand.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `async function LoginBrand()` ([Brand.tsx:5](src/components/admin/Brand.tsx#L5-L22))
  <br>Full logo above the sign-in form, over the same photo as the website's booking section.
  <br>**Uses:** `getSiteData`
- `function BrandIcon()` ([Brand.tsx:25](src/components/admin/Brand.tsx#L25-L27))
  <br>The boxed "IR" on its own, used in the top bar.

</details>

<details>
<summary><b>src/components/admin/CurvePicker.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `const PREVIEW_PHOTOS = ABOUT_STRIP_PHOTOS.slice(0, 8).map( (p)` ([CurvePicker.tsx:10](src/components/admin/CurvePicker.tsx#L10-L12))
  <br>Preview photos (from its name).
  <br>**Inputs:** `0`, `8`
  <br>**Result:** `.map( (p)`
- `function CurvePreview({ bend }: { bend: number })` ([CurvePicker.tsx:17](src/components/admin/CurvePicker.tsx#L17-L86))
  <br>A small moving copy of the website's photo strip, drawn with the same bend.
  <br>**Inputs:** `{ bend }: { bend: number }`
- `const CurvePicker: SelectFieldClientComponent = ({ path, field, readOnly })` ([CurvePicker.tsx:89](src/components/admin/CurvePicker.tsx#L89-L119))
  <br>Scroll design: one card per curve, each with a moving preview.
  <br>**Inputs:** `{ path, field, readOnly }`
- `Code that runs when the file is loaded` ([CurvePicker.tsx:1](src/components/admin/CurvePicker.tsx#L1-L14))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/Dashboard.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function greeting()` ([Dashboard.tsx:64](src/components/admin/Dashboard.tsx#L64-L70))
  <br>Greeting (from its name). Used by `Dashboard`.
- `function formatDate(value: string, options: Intl.DateTimeFormatOptions)` ([Dashboard.tsx:72](src/components/admin/Dashboard.tsx#L72-L77))
  <br>Format date (from its name). Used by `Dashboard`.
  <br>**Inputs:** `value: string`, `options: Intl.DateTimeFormatOptions`
- `async function Dashboard({ initPageResult, payload, user }: AdminViewServerProps)` ([Dashboard.tsx:79](src/components/admin/Dashboard.tsx#L79-L207))
  <br>Dashboard (from its name).
  <br>**Inputs:** `{ initPageResult, payload, user }: AdminViewServerProps`
  <br>**Uses:** `formatDate`, `greeting`, `getSiteData`, `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([Dashboard.tsx:25](src/components/admin/Dashboard.tsx#L25-L62))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/ListCells.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `async function PhotoCell({ cellData, payload }: DefaultServerCellComponentProps)` ([ListCells.tsx:4](src/components/admin/ListCells.tsx#L4-L13))
  <br>Small photo in a list row, for any field that points at the photo library.
  <br>**Inputs:** `{ cellData, payload }: DefaultServerCellComponentProps`
- `async function LinkedNameCell({ cellData, field, i18n, payload }: DefaultServerCellComponentProps)` ([ListCells.tsx:16](src/components/admin/ListCells.tsx#L16-L30))
  <br>The name of a linked item, such as an album's category.
  <br>**Inputs:** `{ cellData, field, i18n, payload }: DefaultServerCellComponentProps`
- `function YesNoCell({ cellData }: DefaultServerCellComponentProps)` ([ListCells.tsx:32](src/components/admin/ListCells.tsx#L32-L38))
  <br>Yes no cell (from its name).
  <br>**Inputs:** `{ cellData }: DefaultServerCellComponentProps`

</details>

<details>
<summary><b>src/components/admin/NavBottom.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function NavBottom()` ([NavBottom.tsx:3](src/components/admin/NavBottom.tsx#L3-L10))
  <br>Nav bottom (from its name).

</details>

<details>
<summary><b>src/components/admin/NavTop.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function NavTop()` ([NavTop.tsx:8](src/components/admin/NavTop.tsx#L8-L33))
  <br>Nav top (from its name).
- `Code that runs when the file is loaded` ([NavTop.tsx:1](src/components/admin/NavTop.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/NewEnquiries.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function NewEnquiries()` ([NewEnquiries.tsx:17](src/components/admin/NewEnquiries.tsx#L17-L49))
  <br>Keeps the "new enquiries" count in the menu up to date: on every page change, after a save, when the person comes back to the tab, and once a minute. Payload draws the menu links itself, so the number is handed to admin.css as a CSS variable, which shows it beside "Enquiries" (and on closed menus).
- `Code that runs when the file is loaded` ([NewEnquiries.tsx:1](src/components/admin/NewEnquiries.tsx#L1-L8))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/PhotoRowLabel.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function PhotoRowLabel()` ([PhotoRowLabel.tsx:9](src/components/admin/PhotoRowLabel.tsx#L9-L42))
  <br>Shows each gallery photo on its row, so the order can be changed by sight.
- `Code that runs when the file is loaded` ([PhotoRowLabel.tsx:1](src/components/admin/PhotoRowLabel.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/PhotoSize.tsx</b> (file, 5 functions)</summary>

File with 5 functions.

- `function ShapeIcon({ ratio: [w, h] }: { ratio: [number, number] })` ([PhotoSize.tsx:4](src/components/admin/PhotoSize.tsx#L4-L11))
  <br>A small outline drawn in the recommended shape.
  <br>**Inputs:** `{ ratio: [w, h] }: { ratio: [number, number] }`
- `const pixels = ({ size }: PhotoGuide)` ([PhotoSize.tsx:13](src/components/admin/PhotoSize.tsx#L13))
  <br>Pixels (from its name). Used by `PhotoSizeNote` and `PhotoSizeGuide`.
  <br>**Inputs:** `{ size }: PhotoGuide`
- `const shape = ({ shape, ratio }: PhotoGuide)` ([PhotoSize.tsx:14](src/components/admin/PhotoSize.tsx#L14))
  <br>Shape (from its name). Used by `PhotoSizeNote` and `PhotoSizeGuide`.
  <br>**Inputs:** `{ shape, ratio }: PhotoGuide`
- `function PhotoSizeNote({ place, intro }: { place: PhotoPlace; intro?: string })` ([PhotoSize.tsx:17](src/components/admin/PhotoSize.tsx#L17-L36))
  <br>"Best for this section" line beside a photo field.
  <br>**Inputs:** `{ place, intro }: { place: PhotoPlace; intro?: string }`
  <br>**Uses:** `pixels`, `shape`
- `function PhotoSizeGuide()` ([PhotoSize.tsx:39](src/components/admin/PhotoSize.tsx#L39-L69))
  <br>Every recommended size in one list, for the photo library.
  <br>**Uses:** `pixels`, `shape`

</details>

<details>
<summary><b>src/components/admin/StatusCell.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function StatusCell({ cellData }: DefaultCellComponentProps)` ([StatusCell.tsx:7](src/components/admin/StatusCell.tsx#L7-L9))
  <br>Shows an enquiry's status as a coloured label in the list.
  <br>**Inputs:** `{ cellData }: DefaultCellComponentProps`
- `Code that runs when the file is loaded` ([StatusCell.tsx:1](src/components/admin/StatusCell.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/admin/StatusPill.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function StatusPill({ status }: { status: string })` ([StatusPill.tsx:7](src/components/admin/StatusPill.tsx#L7-L13))
  <br>Status pill (from its name).
  <br>**Inputs:** `{ status }: { status: string }`
- `Code that runs when the file is loaded` ([StatusPill.tsx:1](src/components/admin/StatusPill.tsx#L1-L5))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/demos/GimbalDemoClient.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `const GimbalThreeCanvas = dynamic( ()` ([GimbalDemoClient.tsx:13](src/components/demos/GimbalDemoClient.tsx#L13-L26))
  <br>Gimbal three canvas (from its name).
- `function FullScreenGimbalStage({ mode }: { mode: "three" | "sequence" })` ([GimbalDemoClient.tsx:58](src/components/demos/GimbalDemoClient.tsx#L58-L255))
  <br>Full screen gimbal stage (from its name).
  <br>**Inputs:** `{ mode }: { mode: "three" | "sequence" }`
  <br>**Uses:** `cn`
- `function GimbalDemoClient()` ([GimbalDemoClient.tsx:257](src/components/demos/GimbalDemoClient.tsx#L257-L344))
  <br>Gimbal demo client (from its name).
  <br>**Uses:** `cn`
- `Code that runs when the file is loaded` ([GimbalDemoClient.tsx:1](src/components/demos/GimbalDemoClient.tsx#L1-L56))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/demos/GimbalSequenceCanvas.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function GimbalSequenceCanvas({ frames, scrollProgress, transparentStage = false, }: GimbalSequenceCanvasProps)` ([GimbalSequenceCanvas.tsx:11](src/components/demos/GimbalSequenceCanvas.tsx#L11-L156))
  <br>Gimbal sequence canvas (from its name).
  <br>**Inputs:** `{ frames, scrollProgress, transparentStage = false, }: GimbalSequenceCanvasProps`
- `Code that runs when the file is loaded` ([GimbalSequenceCanvas.tsx:1](src/components/demos/GimbalSequenceCanvas.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/demos/GimbalThreeCanvas.tsx</b> (file, 5 functions)</summary>

File with 5 functions.

- `function createCarbonTextures()` ([GimbalThreeCanvas.tsx:8](src/components/demos/GimbalThreeCanvas.tsx#L8-L32))
  <br>Create carbon textures (from its name). Used by `GimbalRig`.
- `function createKnurlTexture()` ([GimbalThreeCanvas.tsx:34](src/components/demos/GimbalThreeCanvas.tsx#L34-L54))
  <br>Create knurl texture (from its name). Used by `GimbalRig`.
- `function createOledScreenTexture()` ([GimbalThreeCanvas.tsx:56](src/components/demos/GimbalThreeCanvas.tsx#L56-L77))
  <br>Create oled screen texture (from its name). Used by `GimbalRig`.
- `function GimbalRig({ scrollProgress }: GimbalRigProps)` ([GimbalThreeCanvas.tsx:83](src/components/demos/GimbalThreeCanvas.tsx#L83-L359))
  <br>Gimbal rig (from its name).
  <br>**Inputs:** `{ scrollProgress }: GimbalRigProps`
  <br>**Uses:** `createCarbonTextures`, `createKnurlTexture`, `createOledScreenTexture`
- `function GimbalThreeCanvas({ scrollProgress, }: { scrollProgress: number; })` ([GimbalThreeCanvas.tsx:361](src/components/demos/GimbalThreeCanvas.tsx#L361-L423))
  <br>Gimbal three canvas (from its name).
  <br>**Inputs:** `{ scrollProgress, }: { scrollProgress: number; }`
- `Code that runs when the file is loaded` ([GimbalThreeCanvas.tsx:1](src/components/demos/GimbalThreeCanvas.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/motion/Reveal.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function Reveal({ children, delay = 0, className, }: { children: React.ReactNode; delay?: number; className?: string; })` ([Reveal.tsx:6](src/components/motion/Reveal.tsx#L6-L30))
  <br>Reveal (from its name).
  <br>**Inputs:** `{ children, delay = 0, className, }: { children: React.ReactNode; delay?: number; className?: string; }`
- `Code that runs when the file is loaded` ([Reveal.tsx:1](src/components/motion/Reveal.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/motion/SliceReveal.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function SliceReveal({ slices = 5, color = "#efefef", delay = 0, }: { slices?: number; color?: string; delay?: number; })` ([SliceReveal.tsx:11](src/components/motion/SliceReveal.tsx#L11-L50))
  <br>Covers its parent (which must be `relative`) with a few vertical slices that lift away one after another the first time the photo scrolls into view. Phones get a single soft fade instead (the slices looked broken on small cards).
  <br>**Inputs:** `{ slices = 5, color = "#efefef", delay = 0, }: { slices?: number; color?: string; delay?: number; }`
- `Code that runs when the file is loaded` ([SliceReveal.tsx:1](src/components/motion/SliceReveal.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/AlbumDetailClient.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const noopSubscribe = ()` ([AlbumDetailClient.tsx:35](src/components/portfolio/AlbumDetailClient.tsx#L35))
  <br>Noop subscribe (from its name).
- `function AlbumDetailClient({ album, relatedAlbums, categories, settings, totalPhotosCount, }: AlbumDetailClientProps)` ([AlbumDetailClient.tsx:45](src/components/portfolio/AlbumDetailClient.tsx#L45-L353))
  <br>Album detail client (from its name).
  <br>**Inputs:** `{ album, relatedAlbums, categories, settings, totalPhotosCount, }: AlbumDetailClientProps`
  <br>**Uses:** `buildWhatsAppUrl`, `isPlaceholderLink`
- `Code that runs when the file is loaded` ([AlbumDetailClient.tsx:1](src/components/portfolio/AlbumDetailClient.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/AlbumScrollViewer.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function AlbumScrollViewer({ photos, title, nextLabel, keepLabel, onOpen, }: { photos: ViewerPhoto[]; title: string; nextLabel: string; keepLabel: string; onOpen: (index: number) => void; })` ([AlbumScrollViewer.tsx:28](src/components/portfolio/AlbumScrollViewer.tsx#L28-L143))
  <br>Album scroll viewer (from its name).
  <br>**Inputs:** `{ photos, title, nextLabel, keepLabel, onOpen, }: { photos: ViewerPhoto[]; title: string; nextLabel: string; keepLabel: string; onOpen: (index: number) => void; }`
- `Code that runs when the file is loaded` ([AlbumScrollViewer.tsx:1](src/components/portfolio/AlbumScrollViewer.tsx#L1-L20))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/AlbumsIndexClient.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function AlbumsIndexClient({ settings, categories, albums, totalPhotosCount, }: AlbumsIndexClientProps)` ([AlbumsIndexClient.tsx:27](src/components/portfolio/AlbumsIndexClient.tsx#L27-L135))
  <br>Albums index client (from its name).
  <br>**Inputs:** `{ settings, categories, albums, totalPhotosCount, }: AlbumsIndexClientProps`
- `Code that runs when the file is loaded` ([AlbumsIndexClient.tsx:1](src/components/portfolio/AlbumsIndexClient.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/ArtistryBand.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `function BandWord({ text, progress, range, className, }: { text: string; progress: MotionValue<number>; range: [number, number]; className?: string; })` ([ArtistryBand.tsx:19](src/components/portfolio/ArtistryBand.tsx#L19-L52))
  <br>Band word (from its name).
  <br>**Inputs:** `{ text, progress, range, className, }: { text: string; progress: MotionValue<number>; range: [number, number]; className?: string; }`
- `function ArtistryBand({ image, index, label, lead, mid, end, }: { image: string; index: string; label: string; lead: string; mid: string; end: string; })` ([ArtistryBand.tsx:54](src/components/portfolio/ArtistryBand.tsx#L54-L119))
  <br>Artistry band (from its name).
  <br>**Inputs:** `{ image, index, label, lead, mid, end, }: { image: string; index: string; label: string; lead: string; mid: string; end: string; }`
- `Code that runs when the file is loaded` ([ArtistryBand.tsx:1](src/components/portfolio/ArtistryBand.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/CurvedStrip.tsx</b> (file, 4 functions)</summary>

File with 4 functions.

- `async function loadPhotoTexture(url: string): Promise<{ tex: THREE.Texture; flip: number }>` ([CurvedStrip.tsx:64](src/components/portfolio/CurvedStrip.tsx#L64-L85))
  <br>Load a photo as a texture without blocking the page: the image is downloaded and decoded *off the main thread* (createImageBitmap), already shrunk to MAX_TEXTURE_H. Falls back to a normal image load where that isn't supported. `flip` tells the shader whether to turn the image upright. Can raise `Error`. Used by `CurvedStrip`.
  <br>**Inputs:** `url: string`
  <br>**Result:** `Promise<{ tex: THREE.Texture; flip: number }>`
- `function whenIdle(fn: () => void)` ([CurvedStrip.tsx:88](src/components/portfolio/CurvedStrip.tsx#L88-L92))
  <br>Run `fn` when the browser is idle (so uploads never land in the middle of an animation). Used by `CurvedStrip`.
  <br>**Inputs:** `fn: () => void`
- `function supportsWebGL()` ([CurvedStrip.tsx:94](src/components/portfolio/CurvedStrip.tsx#L94-L101))
  <br>Supports web gl (from its name). Used by `CurvedStrip`.
- `` function CurvedStrip({ photos, onOpen, curve, dragHint, fill = false, cardScale = 0.6, }: { photos: PhotoItem[]; /** Called with the photo's index in `photos` when a photo is clicked (never on phones). */ onOpen: (index: number) => void; curve: StripCurve; dragHint: string; /** Fill the parent's hei... `` ([CurvedStrip.tsx:105](src/components/portfolio/CurvedStrip.tsx#L105-L572))
  <br>Curved strip (from its name).
  <br>**Uses:** `loadPhotoTexture`, `supportsWebGL`, `whenIdle`, `useIsPhone`, `bendOf`, `cn`
- `Code that runs when the file is loaded` ([CurvedStrip.tsx:1](src/components/portfolio/CurvedStrip.tsx#L1-L56))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/portfolio/MasonryGallery.tsx</b> (file, 4 functions)</summary>

File with 4 functions.

- `function subscribeFavorites(onChange: () => void)` ([MasonryGallery.tsx:25](src/components/portfolio/MasonryGallery.tsx#L25-L32))
  <br>Subscribe favorites (from its name).
  <br>**Inputs:** `onChange: () => void`
- `function getFavoritesSnapshot(): string` ([MasonryGallery.tsx:34](src/components/portfolio/MasonryGallery.tsx#L34-L40))
  <br>Get favorites snapshot (from its name).
  <br>**Result:** `string`
- `function getFavoritesServerSnapshot(): string` ([MasonryGallery.tsx:42](src/components/portfolio/MasonryGallery.tsx#L42-L44))
  <br>Get favorites server snapshot (from its name).
  <br>**Result:** `string`
- `function MasonryGallery({ photos, allSlidesPhotos, linkAlbums = false, lightboxState, onLightboxChange, }: MasonryGalleryProps)` ([MasonryGallery.tsx:54](src/components/portfolio/MasonryGallery.tsx#L54-L280))
  <br>Masonry gallery (from its name).
  <br>**Inputs:** `{ photos, allSlidesPhotos, linkAlbums = false, lightboxState, onLightboxChange, }: MasonryGalleryProps`
  <br>**Uses:** `cn`
- `Code that runs when the file is loaded` ([MasonryGallery.tsx:1](src/components/portfolio/MasonryGallery.tsx#L1-L23))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/providers/SmoothScrollProvider.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function getLenis()` ([SmoothScrollProvider.tsx:9](src/components/providers/SmoothScrollProvider.tsx#L9-L11))
  <br>Get lenis (from its name). Used by `HeroSection` and `SiteNav`.
- `function scrollToSection(id: string, navOffset = 52)` ([SmoothScrollProvider.tsx:14](src/components/providers/SmoothScrollProvider.tsx#L14-L23))
  <br>Smoothly scroll to a section by id, leaving room for the sticky nav. Used by `ServicesSection` and `SiteNav`.
  <br>**Inputs:** `id: string`, `navOffset = 52`
- `function SmoothScrollProvider({ children, }: { children: React.ReactNode; })` ([SmoothScrollProvider.tsx:25](src/components/providers/SmoothScrollProvider.tsx#L25-L95))
  <br>Smooth scroll provider (from its name).
  <br>**Inputs:** `{ children, }: { children: React.ReactNode; }`
- `Code that runs when the file is loaded` ([SmoothScrollProvider.tsx:1](src/components/providers/SmoothScrollProvider.tsx#L1-L8))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/AboutBeginnings.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const bold = (chunks: React.ReactNode)` ([AboutBeginnings.tsx:22](src/components/sections/AboutBeginnings.tsx#L22))
  <br>… in the texts: the people and studio names.
  <br>**Inputs:** `chunks: React.ReactNode`
- `function AboutBeginnings()` ([AboutBeginnings.tsx:25](src/components/sections/AboutBeginnings.tsx#L25-L57))
  <br>"With gratitude": comes right after the owner in About.
- `Code that runs when the file is loaded` ([AboutBeginnings.tsx:8](src/components/sections/AboutBeginnings.tsx#L8-L19))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/AboutCinema.tsx</b> (file, 8 functions)</summary>

File with 8 functions.

- `function targetFor(i: number, n: number): [number, number]` ([AboutCinema.tsx:35](src/components/sections/AboutCinema.tsx#L35-L40))
  <br>Target for (from its name). Used by `AboutCinema`.
  <br>**Inputs:** `i: number`, `n: number`
  <br>**Result:** `[number, number]`
- `function inkEdges(el: HTMLElement)` ([AboutCinema.tsx:62](src/components/sections/AboutCinema.tsx#L62-L78))
  <br>Edges of the drawn letter inside its box (px, before scaling). The box itself has empty space around the letter, so lining up the box leaves the letter looking off. Used by `AboutCinema`.
  <br>**Inputs:** `el: HTMLElement`
- `function Letter({ char, delta, progress, }: { char: string; delta: { x: number; y: number }; progress: MotionValue<number>; })` ([AboutCinema.tsx:80](src/components/sections/AboutCinema.tsx#L80-L101))
  <br>Letter (from its name).
  <br>**Inputs:** `{ char, delta, progress, }: { char: string; delta: { x: number; y: number }; progress: MotionValue<number>; }`
- `const easeInOut = (t: number)` ([AboutCinema.tsx:117](src/components/sections/AboutCinema.tsx#L117))
  <br>Ease in out (from its name). Used by `FlyingLetter`.
  <br>**Inputs:** `t: number`
- `function SoloLetter({ char, progress }: { char: string; progress: MotionValue<number> })` ([AboutCinema.tsx:120](src/components/sections/AboutCinema.tsx#L120-L127))
  <br>A word of one letter: this one waits on the photo, then FlyingLetter takes over.
  <br>**Inputs:** `{ char, progress }: { char: string; progress: MotionValue<number> }`
- `function FlyingLetter({ char, flight, progress, bounce, }: { char: string; flight: Flight; progress: MotionValue<number>; bounce: MotionValue<number>; })` ([AboutCinema.tsx:130](src/components/sections/AboutCinema.tsx#L130-L163))
  <br>The same letter drawn inside the header, so it can pass over the bar and land in the logo.
  <br>**Inputs:** `{ char, flight, progress, bounce, }: { char: string; flight: Flight; progress: MotionValue<number>; bounce: MotionValue<number>; }`
  <br>**Uses:** `easeInOut`
- `function StatementWord({ word, range, progress, }: { word: string; range: [number, number]; progress: MotionValue<number>; })` ([AboutCinema.tsx:165](src/components/sections/AboutCinema.tsx#L165-L180))
  <br>Statement word (from its name).
  <br>**Inputs:** `{ word, range, progress, }: { word: string; range: [number, number]; progress: MotionValue<number>; }`
- `function AboutCinema({ cover, coverAlt, word, subtitle, label, tagline, statement, photos, onOpen, stripCurve, stripHint, }: { cover: string; coverAlt: string; word: string; /** Small line under the word (e.g. "Photographz"); fades away as the letters part. */ subtitle: string; label: string; taglin...` ([AboutCinema.tsx:182](src/components/sections/AboutCinema.tsx#L182-L491))
  <br>About cinema (from its name).
  <br>**Uses:** `inkEdges`, `targetFor`, `useIsPhone`
- `Code that runs when the file is loaded` ([AboutCinema.tsx:1](src/components/sections/AboutCinema.tsx#L1-L104))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/AboutSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function AboutSection({ images, stripPhotos, stripCurve, }: { images: SiteSettingsData["sectionImages"]; /** Portfolio photos shown on the curved strip inside the About opening. */ stripPhotos: PhotoItem[]; /** How that strip bends, chosen in the admin (Scroll design). */ stripCurve: StripCurve; })` ([AboutSection.tsx:18](src/components/sections/AboutSection.tsx#L18-L125))
  <br>Photos come from Site Settings → Homepage section photos (placeholders until uploaded).
  <br>**Inputs:** `{ images, stripPhotos, stripCurve, }: { images: SiteSettingsData["sectionImages"]; /** Portfolio photos shown on the curved strip inside the About opening. */ stripPhotos: PhotoItem[]; /** How that strip bends, chosen in the admin (Scroll design). */ stripCurve: StripCurve; }`
- `Code that runs when the file is loaded` ([AboutSection.tsx:1](src/components/sections/AboutSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/AboutTeam.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const bold = (chunks: React.ReactNode)` ([AboutTeam.tsx:4](src/components/sections/AboutTeam.tsx#L4))
  <br>Bold (from its name).
  <br>**Inputs:** `chunks: React.ReactNode`
- `function AboutTeam()` ([AboutTeam.tsx:7](src/components/sections/AboutTeam.tsx#L7-L22))
  <br>Sachin, in the same card as everyone else in About.

</details>

<details>
<summary><b>src/components/sections/AnnouncementRibbon.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function AnnouncementRibbon({ customText }: { customText?: string })` ([AnnouncementRibbon.tsx:7](src/components/sections/AnnouncementRibbon.tsx#L7-L42))
  <br>Announcement ribbon (from its name).
  <br>**Inputs:** `{ customText }: { customText?: string }`
- `Code that runs when the file is loaded` ([AnnouncementRibbon.tsx:1](src/components/sections/AnnouncementRibbon.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/BookingSection.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function cleanLabel(label: string)` ([BookingSection.tsx:35](src/components/sections/BookingSection.tsx#L35-L37))
  <br>Labels arrive as "Full name *"; the form marks optional fields instead. Used by `Field`.
  <br>**Inputs:** `label: string`
- `function Field({ id, label, optional, error, wide, pair, children, }: { id: string; label: string; optional?: string; error?: string; wide?: boolean; /** Short field that stays half width even on phones, beside its partner. */ pair?: boolean; children: React.ReactNode; })` ([BookingSection.tsx:39](src/components/sections/BookingSection.tsx#L39-L67))
  <br>Field (from its name).
  <br>**Inputs:** `{ id, label, optional, error, wide, pair, children, }: { id: string; label: string; optional?: string; error?: string; wide?: boolean; /** Short field that stays half width even on phones, beside its partner. */ pair?: boolean; children: React.ReactNode; }`
  <br>**Uses:** `cleanLabel`
- `function BookingSection({ settings, prefilledEventType, }: BookingSectionProps)` ([BookingSection.tsx:69](src/components/sections/BookingSection.tsx#L69-L512))
  <br>Booking section (from its name).
  <br>**Inputs:** `{ settings, prefilledEventType, }: BookingSectionProps`
  <br>**Uses:** `submitBookingEnquiry`, `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([BookingSection.tsx:1](src/components/sections/BookingSection.tsx#L1-L27))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/ContactSection.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `const isPlaceholder = (v?: string)` ([ContactSection.tsx:12](src/components/sections/ContactSection.tsx#L12))
  <br>Values still set to a CMS placeholder like "\[PHONE]" are shown as text, not links. Used by `ContactSection`.
  <br>**Inputs:** `v?: string`
- `function formatIndianNumber(raw: string)` ([ContactSection.tsx:15](src/components/sections/ContactSection.tsx#L15-L19))
  <br>"917806996699" -> "+91 78069 96699" (other formats are shown as given, with a +). Used by `ContactSection`.
  <br>**Inputs:** `raw: string`
- `function ContactSection({ settings }: { settings: SiteSettingsData })` ([ContactSection.tsx:21](src/components/sections/ContactSection.tsx#L21-L162))
  <br>Contact section (from its name).
  <br>**Inputs:** `{ settings }: { settings: SiteSettingsData }`
  <br>**Uses:** `formatIndianNumber`, `isPlaceholder`, `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([ContactSection.tsx:1](src/components/sections/ContactSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/ExperienceSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function ExperienceSection({ reviews }: { reviews: ReviewItem[] })` ([ExperienceSection.tsx:10](src/components/sections/ExperienceSection.tsx#L10-L55))
  <br>Experience section (from its name).
  <br>**Inputs:** `{ reviews }: { reviews: ReviewItem[] }`
- `Code that runs when the file is loaded` ([ExperienceSection.tsx:1](src/components/sections/ExperienceSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/FinalCtaBand.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function FinalCtaBand({ backdropImage, whatsappNumber, }: { backdropImage: string; whatsappNumber: string; })` ([FinalCtaBand.tsx:11](src/components/sections/FinalCtaBand.tsx#L11-L85))
  <br>Final cta band (from its name).
  <br>**Inputs:** `{ backdropImage, whatsappNumber, }: { backdropImage: string; whatsappNumber: string; }`
  <br>**Uses:** `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([FinalCtaBand.tsx:1](src/components/sections/FinalCtaBand.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/Footer.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `function LinkColumn({ id, title, links, }: { id: string; title: string; links: Array<{ label: string; href: string }>; })` ([Footer.tsx:22](src/components/sections/Footer.tsx#L22-L61))
  <br>A list of links: folds away on phones, always open from tablet size up.
  <br>**Inputs:** `{ id, title, links, }: { id: string; title: string; links: Array<{ label: string; href: string }>; }`
  <br>**Uses:** `cn`
- `function Footer({ settings }: { settings: SiteSettingsData })` ([Footer.tsx:63](src/components/sections/Footer.tsx#L63-L224))
  <br>Footer (from its name).
  <br>**Inputs:** `{ settings }: { settings: SiteSettingsData }`
  <br>**Uses:** `cn`, `buildWhatsAppUrl`, `isPlaceholderLink`
- `Code that runs when the file is loaded` ([Footer.tsx:1](src/components/sections/Footer.tsx#L1-L19))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/HeroFinale.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const clamp = (v: number, lo: number, hi: number)` ([HeroFinale.tsx:46](src/components/sections/HeroFinale.tsx#L46))
  <br>Clamp (from its name). Used by `HeroFinale`.
  <br>**Inputs:** `v: number`, `lo: number`, `hi: number`
- `function HeroFinale({ ref, sectionRef, gimbalRef, lead, strong, soft }: HeroFinaleProps)` ([HeroFinale.tsx:57](src/components/sections/HeroFinale.tsx#L57-L179))
  <br>The closing layout of the opening: a small lead line, then EXTRA / ordinary across the screen. Every word starts exactly on top of the normal headline (HeroHeadline's `data-hero-from`), which has the same lines and indents, and all of them grow together as one block: a plain zoom that carries the words over the camera while it moves back and slides underneath them. The words are always the top lay...
  <br>**Inputs:** `{ ref, sectionRef, gimbalRef, lead, strong, soft }: HeroFinaleProps`
  <br>**Uses:** `clamp`, `EASE`
- `Code that runs when the file is loaded` ([HeroFinale.tsx:1](src/components/sections/HeroFinale.tsx#L1-L47))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/HeroHeadline.tsx</b> (file, 4 functions)</summary>

File with 4 functions.

- `const EASE = (t: number)` ([HeroHeadline.tsx:25](src/components/sections/HeroHeadline.tsx#L25))
  <br>Ease (from its name). Used by `HeroFinale` and `Letter`.
  <br>**Inputs:** `t: number`
- `function Letter({ progress, open, children, className, }: { progress: MotionValue<number>; open: [number, number]; children: string; className?: string; })` ([HeroHeadline.tsx:28](src/components/sections/HeroHeadline.tsx#L28-L64))
  <br>A letter whose width opens, so neighbours glide instead of jumping.
  <br>**Inputs:** `{ progress, open, children, className, }: { progress: MotionValue<number>; open: [number, number]; children: string; className?: string; }`
  <br>**Uses:** `EASE`
- `function Word({ progress, index, children, }: { progress: MotionValue<number>; index: number; children: string; })` ([HeroHeadline.tsx:66](src/components/sections/HeroHeadline.tsx#L66-L87))
  <br>Word (from its name).
  <br>**Inputs:** `{ progress, index, children, }: { progress: MotionValue<number>; index: number; children: string; }`
- `function HeroHeadline({ progress, lead, strong, soft, }: HeroHeadlineProps)` ([HeroHeadline.tsx:101](src/components/sections/HeroHeadline.tsx#L101-L182))
  <br>"Let's make something EXTRAordinary", built in step with the gimbal: the lead words rise one by one, EXTRA lands, then "ordinary" types in on the line below. At progress 1 it is exactly the static headline.
  <br>**Inputs:** `{ progress, lead, strong, soft, }: HeroHeadlineProps`
- `Code that runs when the file is loaded` ([HeroHeadline.tsx:1](src/components/sections/HeroHeadline.tsx#L1-L23))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/HeroSection.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `const easeInOutCubic = (t: number)` ([HeroSection.tsx:26](src/components/sections/HeroSection.tsx#L26))
  <br>Ease in out cubic (from its name). Used by `HeroSection`.
  <br>**Inputs:** `t: number`
- `function HeroSection()` ([HeroSection.tsx:36](src/components/sections/HeroSection.tsx#L36-L448))
  <br>Hero section (from its name).
  <br>**Uses:** `getLenis`, `easeInOutCubic`, `cn`
- `Code that runs when the file is loaded` ([HeroSection.tsx:1](src/components/sections/HeroSection.tsx#L1-L27))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/InstagramSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function InstagramSection({ posts, handle, instagramUrl, }: InstagramSectionProps)` ([InstagramSection.tsx:19](src/components/sections/InstagramSection.tsx#L19-L87))
  <br>Instagram section (from its name).
  <br>**Inputs:** `{ posts, handle, instagramUrl, }: InstagramSectionProps`
  <br>**Uses:** `isPlaceholderLink`
- `Code that runs when the file is loaded` ([InstagramSection.tsx:1](src/components/sections/InstagramSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/PortfolioSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function PortfolioSection({ categories, photos, activeCategory, onCategoryChange, bandImage, }: PortfolioSectionProps)` ([PortfolioSection.tsx:25](src/components/sections/PortfolioSection.tsx#L25-L162))
  <br>Portfolio section (from its name).
  <br>**Inputs:** `{ categories, photos, activeCategory, onCategoryChange, bandImage, }: PortfolioSectionProps`
  <br>**Uses:** `cn`
- `Code that runs when the file is loaded` ([PortfolioSection.tsx:1](src/components/sections/PortfolioSection.tsx#L1-L23))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/ReviewBoard.tsx</b> (file, 4 functions)</summary>

File with 4 functions.

- `const eventOf = (review: ReviewItem): EventKey | undefined` ([ReviewBoard.tsx:35](src/components/sections/ReviewBoard.tsx#L35-L36))
  <br>Event of (from its name). Used by `ReviewBoard`.
  <br>**Inputs:** `review: ReviewItem`
  <br>**Result:** `EventKey | undefined`
- `function Stars({ value, size, label }: { value: number; size: number; label: string })` ([ReviewBoard.tsx:41](src/components/sections/ReviewBoard.tsx#L41-L57))
  <br>Stars (from its name).
  <br>**Inputs:** `{ value, size, label }: { value: number; size: number; label: string }`
  <br>**Uses:** `cn`
- `function ReviewCard({ review, starsLabel }: { review: ReviewItem; starsLabel: string })` ([ReviewBoard.tsx:59](src/components/sections/ReviewBoard.tsx#L59-L88))
  <br>Review card (from its name).
  <br>**Inputs:** `{ review, starsLabel }: { review: ReviewItem; starsLabel: string }`
- `function ReviewBoard({ reviews }: { reviews: ReviewItem[] })` ([ReviewBoard.tsx:90](src/components/sections/ReviewBoard.tsx#L90-L213))
  <br>Review board (from its name).
  <br>**Inputs:** `{ reviews }: { reviews: ReviewItem[] }`
  <br>**Uses:** `eventOf`, `cn`
- `Code that runs when the file is loaded` ([ReviewBoard.tsx:1](src/components/sections/ReviewBoard.tsx#L1-L39))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/ReviewsSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function ReviewsSection({ reviews }: { reviews: ReviewItem[] })` ([ReviewsSection.tsx:11](src/components/sections/ReviewsSection.tsx#L11-L95))
  <br>Reviews section (from its name).
  <br>**Inputs:** `{ reviews }: { reviews: ReviewItem[] }`
- `Code that runs when the file is loaded` ([ReviewsSection.tsx:1](src/components/sections/ReviewsSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/ServicesSection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function ServicesSection({ services, onBookExperience, }: ServicesSectionProps)` ([ServicesSection.tsx:17](src/components/sections/ServicesSection.tsx#L17-L150))
  <br>Services section (from its name).
  <br>**Inputs:** `{ services, onBookExperience, }: ServicesSectionProps`
  <br>**Uses:** `scrollToSection`
- `Code that runs when the file is loaded` ([ServicesSection.tsx:1](src/components/sections/ServicesSection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/SiteNav.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function SiteNav({ categories, featuredAlbums, totalPhotosCount, whatsappNumber, onSelectCategory, onMenuOpenChange, }: SiteNavProps)` ([SiteNav.tsx:28](src/components/sections/SiteNav.tsx#L28-L551))
  <br>Site nav (from its name).
  <br>**Inputs:** `{ categories, featuredAlbums, totalPhotosCount, whatsappNumber, onSelectCategory, onMenuOpenChange, }: SiteNavProps`
  <br>**Uses:** `getLenis`, `scrollToSection`, `cn`, `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([SiteNav.tsx:1](src/components/sections/SiteNav.tsx#L1-L26))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/sections/WhySection.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function WhySection({ image }: { image: string })` ([WhySection.tsx:10](src/components/sections/WhySection.tsx#L10-L64))
  <br>`image` comes from Site Settings → Homepage section photos (placeholder until uploaded).
  <br>**Inputs:** `{ image }: { image: string }`
- `Code that runs when the file is loaded` ([WhySection.tsx:1](src/components/sections/WhySection.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/BrandIcons.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function InstagramIcon({ className = "h-4 w-4" }: { className?: string })` ([BrandIcons.tsx:3](src/components/ui/BrandIcons.tsx#L3-L20))
  <br>Instagram icon (from its name).
  <br>**Inputs:** `{ className = "h-4 w-4" }: { className?: string }`
- `function YoutubeIcon({ className = "h-4 w-4" }: { className?: string })` ([BrandIcons.tsx:22](src/components/ui/BrandIcons.tsx#L22-L28))
  <br>Youtube icon (from its name).
  <br>**Inputs:** `{ className = "h-4 w-4" }: { className?: string }`
- `function FacebookIcon({ className = "h-4 w-4" }: { className?: string })` ([BrandIcons.tsx:30](src/components/ui/BrandIcons.tsx#L30-L36))
  <br>Facebook icon (from its name).
  <br>**Inputs:** `{ className = "h-4 w-4" }: { className?: string }`

</details>

<details>
<summary><b>src/components/ui/BrandMark.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function BrandMark({ className }: { className?: string })` ([BrandMark.tsx:4](src/components/ui/BrandMark.tsx#L4-L14))
  <br>The boxed "IR" from the logo on its own, in the text colour around it. Set a width.
  <br>**Inputs:** `{ className }: { className?: string }`
  <br>**Uses:** `cn`

</details>

<details>
<summary><b>src/components/ui/Carousel.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function Carousel({ children, prevAriaLabel, nextAriaLabel, className, }: CarouselProps)` ([Carousel.tsx:15](src/components/ui/Carousel.tsx#L15-L88))
  <br>Carousel (from its name).
  <br>**Inputs:** `{ children, prevAriaLabel, nextAriaLabel, className, }: CarouselProps`
  <br>**Uses:** `cn`
- `Code that runs when the file is loaded` ([Carousel.tsx:1](src/components/ui/Carousel.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/DatePicker.tsx</b> (file, 4 functions)</summary>

File with 4 functions.

- `function toKey(d: Date)` ([DatePicker.tsx:8](src/components/ui/DatePicker.tsx#L8-L12))
  <br>"YYYY-MM-DD" in local time, the same format a native date input uses. Used by `DatePicker`.
  <br>**Inputs:** `d: Date`
- `function fromKey(key: string): Date | null` ([DatePicker.tsx:14](src/components/ui/DatePicker.tsx#L14-L17))
  <br>From key (from its name). Used by `DatePicker`.
  <br>**Inputs:** `key: string`
  <br>**Result:** `Date | null`
- `function addDays(d: Date, n: number)` ([DatePicker.tsx:19](src/components/ui/DatePicker.tsx#L19-L21))
  <br>Add days (from its name). Used by `DatePicker`.
  <br>**Inputs:** `d: Date`, `n: number`
- `function DatePicker({ id, value, onChange, locale, placeholder, labels }: DatePickerProps)` ([DatePicker.tsx:32](src/components/ui/DatePicker.tsx#L32-L226))
  <br>Date picker (from its name).
  <br>**Inputs:** `{ id, value, onChange, locale, placeholder, labels }: DatePickerProps`
  <br>**Uses:** `addDays`, `fromKey`, `toKey`
- `Code that runs when the file is loaded` ([DatePicker.tsx:1](src/components/ui/DatePicker.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/FloatingWhatsApp.tsx</b> (file, 3 functions)</summary>

File with 3 functions.

- `function WhatsAppLogo({ className }: { className?: string })` ([FloatingWhatsApp.tsx:12](src/components/ui/FloatingWhatsApp.tsx#L12-L18))
  <br>The WhatsApp mark (phone inside a speech bubble).
  <br>**Inputs:** `{ className }: { className?: string }`
- `function WhatsAppTile({ className }: { className?: string })` ([FloatingWhatsApp.tsx:21](src/components/ui/FloatingWhatsApp.tsx#L21-L37))
  <br>The green rounded square behind the mark, shaped like an iPhone app icon.
  <br>**Inputs:** `{ className }: { className?: string }`
- `function FloatingWhatsApp({ whatsappNumber, hiddenByMenu = false, showFromId, }: { whatsappNumber: string; hiddenByMenu?: boolean; /** Stay hidden until the visitor scrolls down to this element (and above it again). */ showFromId?: string; })` ([FloatingWhatsApp.tsx:43](src/components/ui/FloatingWhatsApp.tsx#L43-L197))
  <br>Floating whats app (from its name).
  <br>**Inputs:** `{ whatsappNumber, hiddenByMenu = false, showFromId, }: { whatsappNumber: string; hiddenByMenu?: boolean; /** Stay hidden until the visitor scrolls down to this element (and above it again). */ showFromId?: string; }`
  <br>**Uses:** `useIsPhone`, `buildWhatsAppUrl`
- `Code that runs when the file is loaded` ([FloatingWhatsApp.tsx:1](src/components/ui/FloatingWhatsApp.tsx#L1-L41))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/FramedPortrait.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function FramedPortrait({ src, alt, sizes, card, className, cardClassName, frameClassName = "frame-offset", }: { src: string; alt: string; sizes: string; /** What fills the square card: a logo or a small photo. */ card: React.ReactNode; className?: string; cardClassName?: string; /** frame-offset, o...` ([FramedPortrait.tsx:5](src/components/ui/FramedPortrait.tsx#L5-L41))
  <br>Black-and-white portrait with an offset outline and a small square card on its lower right corner.
  <br>**Uses:** `cn`

</details>

<details>
<summary><b>src/components/ui/GlassButton.tsx</b> (file, 2 functions)</summary>

File with 2 functions.

- `function handleGlassPointerMove( e: React.PointerEvent<HTMLElement> )` ([GlassButton.tsx:38](src/components/ui/GlassButton.tsx#L38-L47))
  <br>Handle glass pointer move (from its name). Used by `GlassButton` and `GlassIconButton`.
  <br>**Inputs:** `e: React.PointerEvent<HTMLElement>`
- `const GlassButton = React.forwardRef< HTMLButtonElement, GlassButtonProps >(function GlassButton( { variant = "glass", size = "md", icon, iconPosition = "right", asChild = false, className, children, onPointerMove, type = "button", ...props }, ref )` ([GlassButton.tsx:49](src/components/ui/GlassButton.tsx#L49-L123))
  <br>Glass button (from its name).
  <br>**Inputs:** `{ variant = "glass", size = "md", icon, iconPosition = "right", asChild = false, className, children, onPointerMove, type = "button", ...props }`, `ref`
  <br>**Uses:** `handleGlassPointerMove`, `cn`
- `Code that runs when the file is loaded` ([GlassButton.tsx:1](src/components/ui/GlassButton.tsx#L1-L36))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/GlassIconButton.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `const GlassIconButton = React.forwardRef< HTMLButtonElement, GlassIconButtonProps >(function GlassIconButton( { variant = "glass", size = "md", asChild = false, className, children, onPointerMove, type = "button", ...props }, ref )` ([GlassIconButton.tsx:33](src/components/ui/GlassIconButton.tsx#L33-L89))
  <br>Glass icon button (from its name).
  <br>**Inputs:** `{ variant = "glass", size = "md", asChild = false, className, children, onPointerMove, type = "button", ...props }`, `ref`
  <br>**Uses:** `handleGlassPointerMove`, `cn`
- `Code that runs when the file is loaded` ([GlassIconButton.tsx:1](src/components/ui/GlassIconButton.tsx#L1-L31))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/LiquidGlassFilter.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function LiquidGlassFilter()` ([LiquidGlassFilter.tsx:1](src/components/ui/LiquidGlassFilter.tsx#L1-L37))
  <br>Liquid glass filter (from its name).

</details>

<details>
<summary><b>src/components/ui/MonoHeading.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function MonoHeading({ index, label, title, titleSoft, description, align = "left", dark = false, className, }: MonoHeadingProps)` ([MonoHeading.tsx:21](src/components/ui/MonoHeading.tsx#L21-L76))
  <br>Section heading used across the homepage: "02 — About us" + two-tone headline.
  <br>**Inputs:** `{ index, label, title, titleSoft, description, align = "left", dark = false, className, }: MonoHeadingProps`
  <br>**Uses:** `cn`

</details>

<details>
<summary><b>src/components/ui/PersonCard.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function PersonCard({ photo, photoAlt, name, role, logo, logoAlt = "", children, }: { photo: string; photoAlt: string; name: string; role: string; /** Picture for the small square on the portrait; the "I" mark when left out. */ logo?: string; logoAlt?: string; /** The story, as paragraphs. */ childr...` ([PersonCard.tsx:9](src/components/ui/PersonCard.tsx#L9-L63))
  <br>One person in About: portrait, name and role, then their story. Everyone uses this same card, so all the portraits are the same size at every screen width.

</details>

<details>
<summary><b>src/components/ui/SectionHeader.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function SectionHeader({ eyebrow, titlePrimary, titleMuted, description, align = "left", dark = false, className, }: SectionHeaderProps)` ([SectionHeader.tsx:14](src/components/ui/SectionHeader.tsx#L14-L56))
  <br>Section header (from its name).
  <br>**Inputs:** `{ eyebrow, titlePrimary, titleMuted, description, align = "left", dark = false, className, }: SectionHeaderProps`
  <br>**Uses:** `cn`

</details>

<details>
<summary><b>src/components/ui/SegmentedControl.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function SegmentedControl({ items, value, onChange, layoutId = "segmented-pill", className, }: { items: SegmentedItem[]; value: string; onChange: (id: string) => void; layoutId?: string; className?: string; })` ([SegmentedControl.tsx:13](src/components/ui/SegmentedControl.tsx#L13-L71))
  <br>Segmented control (from its name).
  <br>**Inputs:** `{ items, value, onChange, layoutId = "segmented-pill", className, }: { items: SegmentedItem[]; value: string; onChange: (id: string) => void; layoutId?: string; className?: string; }`
  <br>**Uses:** `cn`
- `Code that runs when the file is loaded` ([SegmentedControl.tsx:1](src/components/ui/SegmentedControl.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/SelectMenu.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function SelectMenu({ id, value, onChange, options, placeholder, invalid, onBlur }: SelectMenuProps)` ([SelectMenu.tsx:23](src/components/ui/SelectMenu.tsx#L23-L167))
  <br>A styled replacement for &lt;select>: same keyboard behaviour, site look.
  <br>**Inputs:** `{ id, value, onChange, options, placeholder, invalid, onBlur }: SelectMenuProps`
- `Code that runs when the file is loaded` ([SelectMenu.tsx:1](src/components/ui/SelectMenu.tsx#L1))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/components/ui/StatTile.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function StatTile({ value, label, className, }: { value: string; label: string; className?: string; })` ([StatTile.tsx:4](src/components/ui/StatTile.tsx#L4-L28))
  <br>Stat tile (from its name).
  <br>**Inputs:** `{ value, label, className, }: { value: string; label: string; className?: string; }`
  <br>**Uses:** `cn`

</details>

<details>
<summary><b>src/emails/BookingNotifyEmail.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function BookingNotifyEmail({ name, phone, email, eventType, budget, eventDate, venue, message, locale, whatsappReplyUrl, }: BookingNotifyEmailProps)` ([BookingNotifyEmail.tsx:28](src/emails/BookingNotifyEmail.tsx#L28-L97))
  <br>Booking notify email (from its name). Used by `submitBookingEnquiry`.
  <br>**Inputs:** `{ name, phone, email, eventType, budget, eventDate, venue, message, locale, whatsappReplyUrl, }: BookingNotifyEmailProps`
- `Code that runs when the file is loaded` ([BookingNotifyEmail.tsx:99](src/emails/BookingNotifyEmail.tsx#L99-L104))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/emails/ClientAutoReplyEmail.tsx</b> (file, 1 function)</summary>

File with 1 function.

- `function ClientAutoReplyEmail({ name, eventType, locale, }: ClientAutoReplyEmailProps)` ([ClientAutoReplyEmail.tsx:19](src/emails/ClientAutoReplyEmail.tsx#L19-L59))
  <br>Client auto reply email (from its name). Used by `submitBookingEnquiry`.
  <br>**Inputs:** `{ name, eventType, locale, }: ClientAutoReplyEmailProps`

</details>

<details>
<summary><b>src/globals/ScrollDesign.ts</b> (file, 1 function)</summary>

File with 1 function.

- `read: ()` ([ScrollDesign.ts:8](src/globals/ScrollDesign.ts#L8))
  <br>Read (from its name).

</details>

<details>
<summary><b>src/globals/SiteSettings.ts</b> (file, 2 functions)</summary>

File with 2 functions.

- `read: ()` ([SiteSettings.ts:8](src/globals/SiteSettings.ts#L8))
  <br>Read (from its name).
- `read: ({ req })` ([SiteSettings.ts:60](src/globals/SiteSettings.ts#L60))
  <br>Read (from its name).
  <br>**Inputs:** `{ req }`

</details>

<details>
<summary><b>src/hooks/refreshSite.ts</b> (file, 3 functions)</summary>

File with 3 functions.

- `async function refreshSite()` ([refreshSite.ts:5](src/hooks/refreshSite.ts#L5-L12))
  <br>Drops the cached site content so the next visitor gets what was just saved in the admin.
- `function refreshesSite(collection: CollectionConfig): CollectionConfig` ([refreshSite.ts:14](src/hooks/refreshSite.ts#L14-L23))
  <br>Refreshes site (from its name). Used by `<top-level code>`.
  <br>**Inputs:** `collection: CollectionConfig`
  <br>**Result:** `CollectionConfig`
- `function globalRefreshesSite(global: GlobalConfig): GlobalConfig` ([refreshSite.ts:25](src/hooks/refreshSite.ts#L25-L33))
  <br>Global refreshes site (from its name). Used by `<top-level code>`.
  <br>**Inputs:** `global: GlobalConfig`
  <br>**Result:** `GlobalConfig`

</details>

<details>
<summary><b>src/hooks/uploadOriginalOnly.ts</b> (file, 1 function)</summary>

File with 1 function.

- `const uploadOriginalOnly: CollectionBeforeChangeHook = ({ data, req })` ([uploadOriginalOnly.ts:10](src/hooks/uploadOriginalOnly.ts#L10-L15))
  <br>Sends only the original photo to Cloudinary, which makes its own smaller sizes. The storage plugin uploads Payload's resized copies alongside the original and lets whichever finishes last overwrite the photo's link, so originals were being replaced by a 480px crop. Dropping the copies here, before the plugin sees them, prevents that.
  <br>**Inputs:** `{ data, req }`

</details>

<details>
<summary><b>src/hooks/useIsPhone.ts</b> (file, 2 functions)</summary>

File with 2 functions.

- `const subscribe = (onChange: () => void)` ([useIsPhone.ts:6](src/hooks/useIsPhone.ts#L6-L10))
  <br>Subscribe (from its name).
  <br>**Inputs:** `onChange: () => void`
- `function useIsPhone()` ([useIsPhone.ts:13](src/hooks/useIsPhone.ts#L13-L19))
  <br>True on phones. False while the page is rendered on the server. Used by `CurvedStrip`, `AboutCinema` and `FloatingWhatsApp`.
- `Code that runs when the file is loaded` ([useIsPhone.ts:4](src/hooks/useIsPhone.ts#L4))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/i18n/navigation.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([navigation.ts:4](src/i18n/navigation.ts#L4-L5))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/i18n/request.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([request.ts:4](src/i18n/request.ts#L4-L14))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/i18n/routing.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([routing.ts:3](src/i18n/routing.ts#L3-L7))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/about-strip.ts</b> (file, 1 function)</summary>

File with 1 function.

- `const ABOUT_STRIP_PHOTOS: PhotoItem[] = SHOTS.map(([file, title, alt, category, size = [1000, 1250]], i)` ([about-strip.ts:33](src/lib/about-strip.ts#L33-L41))
  <br>About strip photos (from its name).
- `Code that runs when the file is loaded` ([about-strip.ts:11](src/lib/about-strip.ts#L11-L31))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/cache-tags.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([cache-tags.ts:2](src/lib/cache-tags.ts#L2))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/cms.ts</b> (file, 7 functions)</summary>

File with 7 functions.

- `function hasDatabaseConfigured(): boolean` ([cms.ts:27](src/lib/cms.ts#L27-L38))
  <br>Has database configured (from its name). Used by `getSiteData`.
  <br>**Result:** `boolean`
- `function resolveMedia(doc: unknown, fallbackAlt = ""): MediaAsset` ([cms.ts:50](src/lib/cms.ts#L50-L62))
  <br>Resolve media (from its name). Used by `loadSiteData`.
  <br>**Inputs:** `doc: unknown`, `fallbackAlt = ""`
  <br>**Result:** `MediaAsset`
- `function extractLexicalParagraphs(rich: unknown): string[]` ([cms.ts:64](src/lib/cms.ts#L64-L76))
  <br>Extract lexical paragraphs (from its name). Used by `loadSiteData`.
  <br>**Inputs:** `rich: unknown`
  <br>**Result:** `string[]`
- `function getFallbackSiteData(locale: Locale): SiteData` ([cms.ts:78](src/lib/cms.ts#L78-L88))
  <br>Get fallback site data (from its name). Used by `loadSiteData` and `getSiteData`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `SiteData`
  <br>**Uses:** `getFallbackAlbums`, `getFallbackCategories`, `getFallbackInstagramPosts`, `getFallbackPhotos`, `getFallbackReviews`, `getFallbackServices`, `getFallbackSiteSettings`
- `async function loadSiteData(locale: Locale): Promise<SiteData>` ([cms.ts:91](src/lib/cms.ts#L91-L270))
  <br>Reads everything from the CMS. Throws when the database can't be reached, so a failure is never cached.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `Promise<SiteData>`
  <br>**Uses:** `extractLexicalParagraphs`, `getFallbackSiteData`, `resolveMedia`, `isStripCurve`
- `async function getSiteData(locale: Locale): Promise<SiteData>` ([cms.ts:279](src/lib/cms.ts#L279-L287))
  <br>Get site data (from its name). Used by `src/app/`, `LoginBrand`, `Dashboard` and `getAlbumBySlug`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `Promise<SiteData>`
  <br>**Uses:** `getFallbackSiteData`, `hasDatabaseConfigured`
- `async function getAlbumBySlug( slug: string, locale: Locale ): Promise<{ album: AlbumItem | null; related: AlbumItem[]; settings: SiteSettingsData }>` ([cms.ts:289](src/lib/cms.ts#L289-L297))
  <br>Get album by slug (from its name). Used by `src/app/`.
  <br>**Inputs:** `slug: string`, `locale: Locale`
  <br>**Result:** `Promise<{ album: AlbumItem | null; related: AlbumItem[]; settings: SiteSettingsData }>`
  <br>**Uses:** `getSiteData`
- `Code that runs when the file is loaded` ([cms.ts:274](src/lib/cms.ts#L274-L277))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/fallback-data.ts</b> (file, 9 functions)</summary>

File with 9 functions.

- `function stockPhoto(index: number, w = 1200, h?: number)` ([fallback-data.ts:132](src/lib/fallback-data.ts#L132-L134))
  <br>Placeholder photo from the stock pool (swap for real client photos later).
  <br>**Inputs:** `index: number`, `w = 1200`, `h?: number`
  <br>**Uses:** `u`
- `function u(index: number, w = 1200, h?: number)` ([fallback-data.ts:136](src/lib/fallback-data.ts#L136-L141))
  <br>U (from its name). Used by `stockPhoto`, `getFallbackSiteSettings`, `getFallbackCategories`, `getFallbackAlbums`, `getFallbackPhotos` and 3 more.
  <br>**Inputs:** `index: number`, `w = 1200`, `h?: number`
- `function getFallbackSiteSettings(locale: Locale): SiteSettingsData` ([fallback-data.ts:143](src/lib/fallback-data.ts#L143-L220))
  <br>Get fallback site settings (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `SiteSettingsData`
  <br>**Uses:** `u`
- `function getFallbackCategories(locale: Locale): CategoryItem[]` ([fallback-data.ts:222](src/lib/fallback-data.ts#L222-L274))
  <br>Get fallback categories (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `CategoryItem[]`
  <br>**Uses:** `u`
- `function getFallbackAlbums(locale: Locale): AlbumItem[]` ([fallback-data.ts:276](src/lib/fallback-data.ts#L276-L481))
  <br>Get fallback albums (from its name). Used by `sitemap`, `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `AlbumItem[]`
  <br>**Uses:** `u`
- `function getFallbackPhotos(locale: Locale): PhotoItem[]` ([fallback-data.ts:483](src/lib/fallback-data.ts#L483-L628))
  <br>Get fallback photos (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `PhotoItem[]`
  <br>**Uses:** `u`
- `function getFallbackServices(locale: Locale): ServiceItem[]` ([fallback-data.ts:630](src/lib/fallback-data.ts#L630-L767))
  <br>Get fallback services (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `ServiceItem[]`
  <br>**Uses:** `u`
- `function getFallbackReviews(locale: Locale): ReviewItem[]` ([fallback-data.ts:769](src/lib/fallback-data.ts#L769-L865))
  <br>Get fallback reviews (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `ReviewItem[]`
  <br>**Uses:** `u`
- `function getFallbackInstagramPosts(locale: Locale): InstagramPostItem[]` ([fallback-data.ts:867](src/lib/fallback-data.ts#L867-L913))
  <br>Get fallback instagram posts (from its name). Used by `getFallbackSiteData` and `seed`.
  <br>**Inputs:** `locale: Locale`
  <br>**Result:** `InstagramPostItem[]`
  <br>**Uses:** `u`
- `Code that runs when the file is loaded` ([fallback-data.ts:13](src/lib/fallback-data.ts#L13-L129))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/photo-guide.ts</b> (file, 1 function)</summary>

File with 1 function.

- `function photoSizeNote(place: PhotoPlace, intro?: string)` ([photo-guide.ts:86](src/lib/photo-guide.ts#L86-L91))
  <br>Admin component config: the size note for one place on the website.
  <br>**Inputs:** `place: PhotoPlace`, `intro?: string`
- `Code that runs when the file is loaded` ([photo-guide.ts:18](src/lib/photo-guide.ts#L18-L81))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/strip-curves.ts</b> (file, 2 functions)</summary>

File with 2 functions.

- `function isStripCurve(value: unknown): value is StripCurve` ([strip-curves.ts:16](src/lib/strip-curves.ts#L16-L18))
  <br>Is strip curve (from its name). Used by `loadSiteData`.
  <br>**Inputs:** `value: unknown`
  <br>**Result:** `value is StripCurve`
- `function bendOf(curve: StripCurve): number` ([strip-curves.ts:20](src/lib/strip-curves.ts#L20-L22))
  <br>Bend of (from its name). Used by `CurvedStrip`.
  <br>**Inputs:** `curve: StripCurve`
  <br>**Result:** `number`
- `Code that runs when the file is loaded` ([strip-curves.ts:6](src/lib/strip-curves.ts#L6-L14))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/lib/utils.ts</b> (file, 1 function)</summary>

File with 1 function.

- `function cn(...inputs: ClassValue[])` ([utils.ts:4](src/lib/utils.ts#L4-L6))
  <br>Cn (from its name). Used by `FullScreenGimbalStage`, `GimbalDemoClient`, `CurvedStrip`, `MasonryGallery`, `LinkColumn` and 15 more.
  <br>**Inputs:** `...inputs: ClassValue[]`

</details>

<details>
<summary><b>src/lib/whatsapp.ts</b> (file, 2 functions)</summary>

File with 2 functions.

- `function buildWhatsAppUrl( rawNumber: string, message?: string ): string` ([whatsapp.ts:4](src/lib/whatsapp.ts#L4-L15))
  <br>Build whats app url (from its name). Used by `Dashboard`, `AlbumDetailClient`, `BookingSection`, `ContactSection`, `FinalCtaBand` and 3 more.
  <br>**Inputs:** `rawNumber: string`, `message?: string`
  <br>**Result:** `string`
- `function isPlaceholderLink(url: string): boolean` ([whatsapp.ts:17](src/lib/whatsapp.ts#L17-L19))
  <br>Is placeholder link (from its name). Used by `AlbumDetailClient`, `Footer` and `InstagramSection`.
  <br>**Inputs:** `url: string`
  <br>**Result:** `boolean`
- `Code that runs when the file is loaded` ([whatsapp.ts:2](src/lib/whatsapp.ts#L2))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/payload.config.ts</b> (file)</summary>

File.

- `Code that runs when the file is loaded` ([payload.config.ts:22](src/payload.config.ts#L22-L114))
  <br>Code that runs when the program or file starts.
  <br>**Uses:** `globalRefreshesSite`, `refreshesSite`

</details>

<details>
<summary><b>src/proxy.ts</b> (file, 1 function)</summary>

File with 1 function.

- `function proxy(request: NextRequest)` ([proxy.ts:7](src/proxy.ts#L7-L9))
  <br>Proxy (from its name).
  <br>**Inputs:** `request: NextRequest`
- `Code that runs when the file is loaded` ([proxy.ts:5](src/proxy.ts#L5-L13))
  <br>Code that runs when the program or file starts.

</details>

<details>
<summary><b>src/seed/clear.ts</b> (file, 1 function)</summary>

File with 1 function.

- `async function clearSeedData()` ([clear.ts:9](src/seed/clear.ts#L9-L39))
  <br>Clear seed data (from its name). Used by `<top-level code>`.
- `Code that runs when the file is loaded` ([clear.ts:5](src/seed/clear.ts#L5-L44))
  <br>Code that runs when the program or file starts.
  <br>**Uses:** `clearSeedData`

</details>

<details>
<summary><b>src/seed/seed.ts</b> (file, 3 functions)</summary>

File with 3 functions.

- `function buildLexicalStory(paragraphs: string[])` ([seed.ts:19](src/seed/seed.ts#L19-L49))
  <br>Build lexical story (from its name). Used by `seed`.
  <br>**Inputs:** `paragraphs: string[]`
- `function findPoolIndexByUrl(url: string): number` ([seed.ts:51](src/seed/seed.ts#L51-L56))
  <br>Find pool index by url (from its name). Used by `seed`.
  <br>**Inputs:** `url: string`
  <br>**Result:** `number`
- `async function seed()` ([seed.ts:58](src/seed/seed.ts#L58-L376))
  <br>Seed (from its name). Can raise `Error`. Used by `<top-level code>`.
  <br>**Uses:** `getFallbackAlbums`, `getFallbackCategories`, `getFallbackInstagramPosts`, `getFallbackPhotos`, `getFallbackReviews`, `getFallbackServices`, `getFallbackSiteSettings`, `buildLexicalStory`, `findPoolIndexByUrl`
- `Code that runs when the file is loaded` ([seed.ts:15](src/seed/seed.ts#L15-L381))
  <br>Code that runs when the program or file starts.
  <br>**Uses:** `seed`

</details>

<details>
<summary><b>Data types</b> (40)</summary>

- `HomePageClientProps` (interface)
  <br>Interface with 7 data fields.
  <br>**Data:** `settings: SiteSettingsData`, `categories: CategoryItem[]`, `albums: AlbumItem[]`, `photos: PhotoItem[]`, `services: ServiceItem[]`, `reviews: ReviewItem[]`, `instagramPosts?: InstagramPostItem[]`
- `Area` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `slug: CollectionSlug | null`, `href: string`, `label: string`, `text: string`, `icon: LucideIcon`
- `GimbalSequenceCanvasProps` (interface)
  <br>Interface with 3 data fields.
  <br>**Data:** `frames: string[]`, `scrollProgress: number`, `transparentStage?: boolean`
- `GimbalRigProps` (interface)
  <br>Interface with 1 data field.
  <br>**Data:** `scrollProgress: number`
- `AlbumDetailClientProps` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `album: AlbumItem`, `relatedAlbums: AlbumItem[]`, `categories: CategoryItem[]`, `settings: SiteSettingsData`, `totalPhotosCount: number`
- `ViewerPhoto` (interface)
  <br>Interface with 3 data fields.
  <br>**Data:** `url: string`, `alt: string`, `caption?: string`
- `AlbumsIndexClientProps` (interface)
  <br>Interface with 4 data fields.
  <br>**Data:** `settings: SiteSettingsData`, `categories: CategoryItem[]`, `albums: AlbumItem[]`, `totalPhotosCount: number`
- `MasonryGalleryProps` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `photos: PhotoItem[]`, `allSlidesPhotos?: PhotoItem[]`, `linkAlbums?: boolean`, `lightboxState?: { index: number; autoplay: boolean }`, `onLightboxChange?: (state: { index: number; autoplay: boolean }) => void`
- `Flight` (interface)
  <br>From the letter's resting place on the pinned screen to the "I" in the header logo (px).
  <br>**Data:** `left: number`, `top: number`, `origin: string`, `x: number`, `y: number`, `scale: number`
- `BookingSectionProps` (interface)
  <br>Interface with 2 data fields.
  <br>**Data:** `settings: SiteSettingsData`, `prefilledEventType?: string`
- `GimbalPose` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `x: number`, `y: number`, `scale: number`, `rotate: number`, `amount: number`
- `HeroFinaleHandle` (interface)
  <br>Interface with 2 data fields.
  <br>**Data:** `invalidate: () => void`, `paint: (time: number, mouseX: number, mouseY: number) => GimbalPose`
- `HeroFinaleProps` (interface)
  <br>Interface with 6 data fields.
  <br>**Data:** `ref?: React.Ref<HeroFinaleHandle>`, `sectionRef: React.RefObject<HTMLElement | null>`, `gimbalRef: React.RefObject<HTMLElement | null>`, `lead: string`, `strong: string`, `soft: string`
- `HeroHeadlineProps` (interface)
  <br>Interface with 4 data fields.
  <br>**Data:** `progress: MotionValue<number>`, `lead: string`, `strong: string`, `soft: string`
- `InstagramSectionProps` (interface)
  <br>Interface with 3 data fields.
  <br>**Data:** `posts: InstagramPostItem[]`, `handle: string`, `instagramUrl: string`
- `PortfolioSectionProps` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `categories: CategoryItem[]`, `photos: PhotoItem[]`, `activeCategory: string`, `onCategoryChange: (slug: string) => void`, `bandImage: string`
- `ServicesSectionProps` (interface)
  <br>Interface with 2 data fields.
  <br>**Data:** `services: ServiceItem[]`, `onBookExperience: (eventTypeKey: string) => void`
- `SiteNavProps` (interface)
  <br>Interface with 6 data fields.
  <br>**Data:** `categories: CategoryItem[]`, `featuredAlbums: AlbumItem[]`, `totalPhotosCount: number`, `whatsappNumber: string`, `onSelectCategory?: (slug: string) => void`, `onMenuOpenChange?: (open: boolean) => void`
- `CarouselProps` (interface)
  <br>Interface with 4 data fields.
  <br>**Data:** `children: React.ReactNode`, `prevAriaLabel: string`, `nextAriaLabel: string`, `className?: string`
- `DatePickerProps` (interface)
  <br>Interface with 6 data fields.
  <br>**Data:** `id: string`, `value: string`, `onChange: (value: string) => void`, `locale: "en" | "ta"`, `placeholder: string`, `labels: { clear: string; today: string; prev: string; next: string }`
- `GlassButtonProps` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `variant?: GlassButtonVariant`, `size?: GlassButtonSize`, `icon?: React.ReactNode`, `iconPosition?: "left" | "right"`, `asChild?: boolean`
- `GlassIconButtonProps` (interface)
  <br>Interface with 4 data fields.
  <br>**Data:** `variant?: GlassButtonVariant`, `size?: GlassButtonSize`, `"aria-label": string`, `asChild?: boolean`
- `MonoHeadingProps` (interface)
  <br>Interface with 8 data fields.
  <br>**Data:** `index: string`, `label: string`, `title: string`, `titleSoft?: string`, `description?: string`, `align?: "left" | "center"`, `dark?: boolean`, `className?: string`
- `SectionHeaderProps` (interface)
  <br>Interface with 7 data fields.
  <br>**Data:** `eyebrow: string`, `titlePrimary: string`, `titleMuted: string`, `description?: string`, `align?: "left" | "center"`, `dark?: boolean`, `className?: string`
- `SegmentedItem` (interface)
  <br>Interface with 3 data fields.
  <br>**Data:** `id: string`, `label: string`, `count?: number`
- `SelectOption` (interface)
  <br>Interface with 2 data fields.
  <br>**Data:** `value: string`, `label: string`
- `SelectMenuProps` (interface)
  <br>Interface with 7 data fields.
  <br>**Data:** `id: string`, `value: string`, `onChange: (value: string) => void`, `options: SelectOption[]`, `placeholder: string`, `invalid?: boolean`, `onBlur?: () => void`
- `BookingNotifyEmailProps` (interface)
  <br>Interface with 10 data fields.
  <br>**Data:** `name: string`, `phone: string`, `email: string`, `eventType: string`, `budget?: string`, `eventDate?: string`, `venue?: string`, `message: string`, `locale: string`, `whatsappReplyUrl: string`
- `ClientAutoReplyEmailProps` (interface)
  <br>Interface with 3 data fields.
  <br>**Data:** `name: string`, `eventType: string`, `locale: "en" | "ta"`
- `SiteData` (interface)
  <br>Interface with 7 data fields.
  <br>**Data:** `settings: SiteSettingsData`, `categories: CategoryItem[]`, `albums: AlbumItem[]`, `photos: PhotoItem[]`, `services: ServiceItem[]`, `reviews: ReviewItem[]`, `instagramPosts: InstagramPostItem[]`
- `PhotoGuide` (interface)
  <br>The best photo shape for each place on the website, shown beside the upload boxes in the admin. If a section's frame changes shape, update it here too.
  <br>**Data:** `place: string`, `shape: "Tall" | "Wide" | "Square"`, `ratio: [number, number]`, `size: [number, number]`, `anyShape?: boolean`, `note?: string`
- `MediaAsset` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `url: string`, `alt: string`, `width?: number`, `height?: number`, `credit?: string`
- `CategoryItem` (interface)
  <br>Interface with 6 data fields.
  <br>**Data:** `id: string`, `slug: string`, `name: string`, `order: number`, `count: number`, `previewImage?: string`
- `AlbumItem` (interface)
  <br>Interface with 14 data fields.
  <br>**Data:** `id: string`, `slug: string`, `title: string`, `categorySlug: string`, `categoryName: string`, `eventType: string`, `venue: string`, `city: string`, `date: string`, `coverImage: MediaAsset`, `summary: string`, `storyParagraphs: string[]`, `gallery: Array<{ image: MediaAsset; caption?: string; }>`, `featured: boolean`
- `PhotoItem` (interface)
  <br>Interface with 9 data fields.
  <br>**Data:** `id: string`, `title: string`, `location: string`, `categorySlug: string`, `secondaryCategorySlug?: string`, `albumSlug?: string`, `image: MediaAsset`, `order: number`, `showOnHomeGrid: boolean`
- `ServiceItem` (interface)
  <br>Interface with 9 data fields.
  <br>**Data:** `id: string`, `eyebrow: string`, `title: string`, `description: string`, `inclusions: string[]`, `image: MediaAsset`, `eventTypeKey: string`, `order: number`, `tint: string`
- `ReviewItem` (interface)
  <br>Interface with 10 data fields.
  <br>**Data:** `id: string`, `coupleNames: string`, `weddingType: string`, `venue: string`, `quote: string`, `rating: number`, `photo: string`, `initial: string`, `tint: string`, `order: number`
- `InstagramPostItem` (interface)
  <br>Interface with 5 data fields.
  <br>**Data:** `id: string`, `image: MediaAsset`, `postUrl: string`, `caption: string`, `order: number`
- `HeroSlide` (interface)
  <br>Interface with 2 data fields.
  <br>**Data:** `image: MediaAsset`, `caption?: string`
- `SiteSettingsData` (interface)
  <br>Interface with 14 data fields.
  <br>**Data:** `ribbonText: string`, `heroSlides: HeroSlide[]`, `sectionImages: { aboutCover: string; aboutPortrait: string; /** Empty shows the "IR" brand card instead of a photo. */ a...`, `stats: { weddingsCount: string; yearsCount: string; ratingScore: string; praisePercent: string; }`, `stripCurve: StripCurve`, `whatsappNumber: string`, `phone: string`, `email: string`, `studioAddress: string`, `studioHours: string`, `instagramHandle: string`, `instagramUrl: string`, `youtubeUrl: string`, `facebookUrl: string`

</details>
<!-- AUTODOC:END -->

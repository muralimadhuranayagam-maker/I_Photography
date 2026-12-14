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

import type { AdminViewServerProps, CollectionSlug } from "payload";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookImage,
  ChevronRight,
  GalleryHorizontal,
  Gem,
  ImagePlus,
  Images,
  LayoutGrid,
  MessageSquareQuote,
  Phone,
  Settings2,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getSiteData } from "@/lib/cms";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppLogo } from "@/components/ui/FloatingWhatsApp";
import { StatusPill } from "./StatusPill";

const QUICK_ACTIONS: { href: string; label: string; hint: string; icon: LucideIcon }[] = [
  { href: "/admin/collections/albums/create", label: "Add an album", hint: "Share a full event story", icon: BookImage },
  { href: "/admin/collections/media/create", label: "Upload a photo", hint: "Add it to your library", icon: ImagePlus },
  { href: "/admin/collections/reviews/create", label: "Add a review", hint: "Post kind words from a client", icon: MessageSquareQuote },
  { href: "/admin/globals/site-settings", label: "Edit contact details", hint: "Phone, WhatsApp, address", icon: Phone },
];

interface Area {
  slug: CollectionSlug | null; // null: a settings page, which has nothing to count
  href: string;
  label: string;
  text: string;
  icon: LucideIcon;
}

const AREAS: { title: string; items: Area[] }[] = [
  {
    title: "Portfolio",
    items: [
      { slug: "albums", href: "/admin/collections/albums", label: "Albums", text: "Full wedding and event stories, each with its own page.", icon: BookImage },
      { slug: "photos", href: "/admin/collections/photos", label: "Homepage photos", text: "Single photos in the homepage gallery.", icon: LayoutGrid },
      { slug: "categories", href: "/admin/collections/categories", label: "Categories", text: "The filter buttons above your portfolio.", icon: Tags },
      { slug: "media", href: "/admin/collections/media", label: "Photo library", text: "Every photo file you have uploaded.", icon: Images },
    ],
  },
  {
    title: "Website content and settings",
    items: [
      { slug: "services", href: "/admin/collections/services", label: "Services", text: "What you offer and what’s included.", icon: Gem },
      { slug: "reviews", href: "/admin/collections/reviews", label: "Reviews", text: "Kind words from your clients.", icon: MessageSquareQuote },
      { slug: null, href: "/admin/globals/site-settings", label: "Site settings", text: "Contact details, section photos and social links.", icon: Settings2 },
      { slug: null, href: "/admin/globals/scroll-design", label: "Scroll design", text: "The curve of the moving photo strip in About.", icon: GalleryHorizontal },
      { slug: "users", href: "/admin/collections/users", label: "Team logins", text: "People who can sign in here.", icon: Users },
    ],
  },
];

const IST = "Asia/Kolkata";

function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: IST }).format(new Date()),
  );
  if (hour < 12) return "Good morning";
  return hour < 17 ? "Good afternoon" : "Good evening";
}

function formatDate(value: string, options: Intl.DateTimeFormatOptions) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-IN", { timeZone: IST, ...options }).format(date);
}

export async function Dashboard({ initPageResult, payload, user }: AdminViewServerProps) {
  const { req } = initPageResult;
  const access = { overrideAccess: false, req } as const; // only what this person may see

  const slugs = AREAS.flatMap((area) => area.items).flatMap((item) => (item.slug ? [item.slug] : []));
  const [site, newEnquiries, recent, ...totals] = await Promise.all([
    getSiteData("en"),
    payload.count({ collection: "enquiries", where: { status: { equals: "new" } }, ...access }),
    payload.find({ collection: "enquiries", sort: "-createdAt", limit: 5, depth: 0, ...access }),
    ...slugs.map((collection) => payload.count({ collection, ...access })),
  ]);
  const countOf = new Map(slugs.map((slug, i) => [slug, totals[i].totalDocs]));

  const waiting = newEnquiries.totalDocs;
  const firstName = String(user?.name ?? "").trim().split(/\s+/)[0];

  return (
    <div className="ip-dash">
      <header className="ip-hero">
        <Image
          src={site.settings.sectionImages.bookingBackdrop}
          alt=""
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="ip-hero-photo"
        />
        <div className="ip-hero-copy">
          <h1>
            {greeting()}
            {firstName && `, ${firstName}`}.
          </h1>
          <p>
            {waiting === 0
              ? "You have no new enquiries waiting."
              : `You have ${waiting} new ${waiting === 1 ? "enquiry" : "enquiries"} waiting for a reply.`}
          </p>
        </div>
        <div className="ip-hero-actions">
          <Link href="/admin/collections/enquiries" className="ip-btn ip-btn-light">
            View enquiries
          </Link>
          <a href="/" target="_blank" rel="noopener noreferrer" className="ip-btn ip-btn-glass">
            View website
            <ArrowUpRight aria-hidden size={16} strokeWidth={2.2} />
          </a>
        </div>
      </header>

      <section aria-labelledby="ip-quick">
        <h2 id="ip-quick">What would you like to do?</h2>
        <div className="ip-quick">
          {QUICK_ACTIONS.map(({ href, label, hint, icon: Icon }) => (
            <Link key={href} href={href} className="ip-quick-item">
              <Icon aria-hidden size={22} strokeWidth={1.7} />
              <strong>{label}</strong>
              <span>{hint}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="ip-recent">
        <div className="ip-section-head">
          <h2 id="ip-recent">Latest enquiries</h2>
          {recent.totalDocs > 0 && <Link href="/admin/collections/enquiries">See all</Link>}
        </div>
        {recent.docs.length === 0 ? (
          <div className="ip-card ip-empty">
            <strong>No enquiries yet</strong>
            <p>When someone fills in the booking form on your website, it will show up here.</p>
          </div>
        ) : (
          <ul className="ip-card ip-enquiries">
            {recent.docs.map((enquiry) => (
              <li key={enquiry.id}>
                <Link href={`/admin/collections/enquiries/${enquiry.id}`} className="ip-enquiry">
                  <span className="ip-enquiry-who">
                    <strong>{enquiry.name}</strong>
                    <span>
                      {enquiry.eventType}
                      {enquiry.eventDate &&
                        `, ${formatDate(enquiry.eventDate, { day: "numeric", month: "long", year: "numeric" })}`}
                    </span>
                  </span>
                  <span className="ip-enquiry-when">
                    {formatDate(enquiry.createdAt, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
                  </span>
                  <StatusPill status={enquiry.status} />
                </Link>
                <a
                  href={buildWhatsAppUrl(enquiry.phone, `Hello ${enquiry.name}, thank you for contacting IPhotographz.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ip-wa"
                  aria-label={`Reply to ${enquiry.name} on WhatsApp`}
                  title="Reply on WhatsApp"
                >
                  <WhatsAppLogo className="ip-wa-icon" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      {AREAS.map((area) => (
        <section key={area.title} aria-label={area.title}>
          <h2>{area.title}</h2>
          <ul className="ip-card ip-areas">
            {area.items.map(({ slug, href, label, text, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="ip-area">
                  <Icon aria-hidden size={22} strokeWidth={1.7} />
                  <span className="ip-area-text">
                    <strong>{label}</strong>
                    <span>{text}</span>
                  </span>
                  {slug && <span className="ip-area-count">{countOf.get(slug)}</span>}
                  <ChevronRight aria-hidden size={18} className="ip-area-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

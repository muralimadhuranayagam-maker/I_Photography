import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Inter, Cormorant_Garamond, Noto_Sans_Tamil, Poppins, Jost } from "next/font/google";
import { routing, type AppLocale } from "@/i18n/routing";
import { LiquidGlassFilter } from "@/components/ui/LiquidGlassFilter";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Display face for headings (matches the hero design)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

/** Minimal geometric face for form labels, inputs and hints */
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-form",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://iraiphotography.com";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isTa = locale === "ta";

  return {
    metadataBase: new URL(siteUrl),
    title: isTa
      ? "IRAI Photographz — Ordinary Stays Out | சென்னை ஆடம்பர திருமணப் புகைப்படம்"
      : "IRAI Photographz — Ordinary Stays Out | Luxury Wedding Photography Chennai",
    description: isTa
      ? "சென்னை போயஸ் கார்டனில் உள்ள பிரத்யேகத் திருமணப் புகைப்பட ஸ்டுடியோ. தென்னிந்தியா மற்றும் உலகளாவிய திருமணங்களின் உணர்வுப்பூர்வமான தருணங்கள்."
      : "Luxury wedding photography studio in Poes Garden, Chennai, documenting raw emotion, sacred rituals, and destination weddings across South India and worldwide.",
    alternates: {
      canonical: isTa ? "/ta" : "/",
      languages: {
        en: "/",
        ta: "/ta",
      },
    },
    openGraph: {
      type: "website",
      locale: isTa ? "ta_IN" : "en_IN",
      siteName: "IRAI Photographz",
      title: isTa
        ? "IRAI Photographz — Ordinary Stays Out"
        : "IRAI Photographz — Ordinary Stays Out",
      description: isTa
        ? "சென்னை போயஸ் கார்டன் | தென்னிந்தியா & உலகளாவிய திருமணப் புகைப்படக் கலை."
        : "Luxury wedding photography studio in Poes Garden, Chennai.",
      images: [
        {
          url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&h=630&q=80",
          width: 1200,
          height: 630,
          alt: "IRAI Photographz — Ordinary Stays Out",
        },
      ],
    },
  };
}

// Reloading the homepage always starts at the landing screen. Safari (iPhone) can restore the
// old scroll position late, after load, and the page's smooth scrolling turns that into a slide
// down the page; so we jump to the top instantly now, again when the page has loaded, and for a
// short while after, until the visitor touches or scrolls themselves.
const RELOAD_TO_TOP_SCRIPT = `(function(){try{
var n=performance.getEntriesByType("navigation")[0];
if(!n||n.type!=="reload")return;
var p=location.pathname.replace(/\\/+$/,"");
if(p!==""&&p!=="/ta"&&p!=="/en")return;
history.scrollRestoration="manual";
if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);
var done=false,top=function(){if(window.__heroGlide)done=true;if(!done&&window.scrollY!==0)window.scrollTo({top:0,left:0,behavior:"instant"});};
var stop=function(){done=true;};
["touchstart","wheel","keydown","mousedown"].forEach(function(e){addEventListener(e,stop,{passive:true,once:true});});
top();
document.addEventListener("DOMContentLoaded",top);
addEventListener("pageshow",top);
addEventListener("load",function(){top();var t0=Date.now();(function loop(){top();if(!done&&Date.now()-t0<1500)requestAnimationFrame(loop);})();});
}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "IRAI Photographz",
    slogan: "Ordinary Stays Out",
    url: siteUrl,
    email: "hello@iraiphotography.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Poes Garden",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600086",
      addressCountry: "IN",
    },
    areaServed: ["Chennai", "South India", "Worldwide"],
    priceRange: "₹₹₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "500",
    },
  };

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${cormorant.variable} ${notoTamil.variable} ${poppins.variable} ${jost.variable} antialiased`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        {/* Refreshing the homepage always starts at the hero (the browser would otherwise
            restore the old scroll spot, or jump to a #section left in the address bar). */}
        <script dangerouslySetInnerHTML={{ __html: RELOAD_TO_TOP_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            <LiquidGlassFilter />
            {children}
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

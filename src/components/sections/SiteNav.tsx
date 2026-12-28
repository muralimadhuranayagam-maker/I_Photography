"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { WhatsAppLogo } from "@/components/ui/FloatingWhatsApp";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getLenis, scrollToSection } from "@/components/providers/SmoothScrollProvider";
import type { AlbumItem, CategoryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SiteNavProps {
  categories: CategoryItem[];
  featuredAlbums: AlbumItem[];
  totalPhotosCount: number;
  whatsappNumber: string;
  onSelectCategory?: (slug: string) => void;
  onMenuOpenChange?: (open: boolean) => void;
}

const SECTION_IDS = ["home", "about", "services", "portfolio", "why", "experience", "booking", "contact"];

export function SiteNav({
  categories,
  featuredAlbums,
  totalPhotosCount,
  whatsappNumber,
  onSelectCategory,
  onMenuOpenChange,
}: SiteNavProps) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [tone, setTone] = useState<"light" | "dark">("light");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [langHover, setLangHover] = useState<"en" | "ta" | null>(null);
  const [previewSlug, setPreviewSlug] = useState("all");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    onMenuOpenChange?.(mobileOpen);
  }, [mobileOpen, onMenuOpenChange]);

  // Light or dark glass: look at what is behind the bar (three points across it)
  // and use the colour of the nearest solid background there.
  useEffect(() => {
    const header = navRef.current;
    if (!header) return;
    // Colours can come back as lab()/oklch(); let a 1px canvas turn them into RGB.
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const toRgba = (color: string) => {
      if (!ctx) return [255, 255, 255, 0];
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      return Array.from(ctx.getImageData(0, 0, 1, 1).data);
    };
    const isDarkAt = (x: number, y: number) => {
      const under = document.elementsFromPoint(x, y).find((el) => !header.contains(el));
      for (let el: Element | null = under ?? null; el; el = el.parentElement) {
        const [r, g, b, a] = toRgba(getComputedStyle(el).backgroundColor);
        if (a < 128) continue; // mostly see-through: look further down
        return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110;
      }
      return false;
    };
    let queued = false;
    const check = () => {
      queued = false;
      const y = header.getBoundingClientRect().height / 2;
      const w = window.innerWidth;
      const votes = [0.15, 0.5, 0.85].filter((f) => isDarkAt(w * f, y)).length;
      setTone(votes >= 2 ? "dark" : "light");
      // Current section: the one crossing 40% of the screen height.
      if (pathname === "/") {
        const line = window.innerHeight * 0.4;
        const hit = SECTION_IDS.find((id) => {
          const r = document.getElementById(id)?.getBoundingClientRect();
          return r ? r.top <= line && r.bottom > line : false;
        });
        if (hit) setActiveSection(hit);
      }
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /**
   * Phone menu: close the sheet first, then glide to the section once it has gone.
   * Off the homepage (or for Portfolio) the link navigates as usual.
   */
  const goFromMenu = (e: React.MouseEvent, href: string) => {
    setMobileOpen(false);
    // On other pages (e.g. /portfolio) let the link take the visitor to the homepage section.
    if (pathname !== "/") return;
    const id = href.split("#")[1];
    if (!id) return;
    const target = id === "home" ? document.body : document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    e.stopPropagation(); // the page-wide hash handler would scroll a second time
    window.history.replaceState(
      null,
      "",
      id === "home" ? window.location.pathname + window.location.search : `#${id}`
    );
    setTimeout(() => {
      if (id === "home") {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        scrollToSection(id, 64);
      }
    }, 80);
  };

  const switchLocale = (targetLocale: "en" | "ta") => {
    if (targetLocale === locale) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace(`${pathname}${hash}`, { locale: targetLocale });
  };

  // Client's section order. Home (logo) and Booking (the "Book your date" button)
  // are left out of the desktop bar to keep it light; the mobile menu lists all eight.
  const allLinks = [
    { id: "home", label: t("home"), href: "/#home", desktop: false },
    { id: "about", label: t("about"), href: "/#about", desktop: true },
    { id: "services", label: t("services"), href: "/#services", desktop: true },
    { id: "portfolio", label: t("portfolio"), href: "/#portfolio", hasMega: true, desktop: true },
    { id: "why", label: t("why"), href: "/#why", desktop: true },
    { id: "experience", label: t("experience"), href: "/#experience", desktop: true },
    { id: "booking", label: t("booking"), href: "/#booking", desktop: false },
    { id: "contact", label: t("contact"), href: "/#contact", desktop: true },
  ];
  const navLinks = allLinks.filter((l) => l.desktop);

  const handleCategoryClick = (slug: string) => {
    setMegaOpen(false);
    if (onSelectCategory) {
      onSelectCategory(slug);
    }
    const target = document.getElementById("portfolio");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#portfolio`);
    }
  };

  const isHome = pathname === "/";

  // Photo shown beside the category list: the hovered category's, or a featured cover for "All works".
  const hovered = categories.find((c) => c.slug === previewSlug);
  const previewImage =
    hovered?.previewImage ||
    featuredAlbums[0]?.coverImage.url ||
    categories.find((c) => c.previewImage)?.previewImage;
  const previewName = hovered?.name ?? t("allWorks");

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setMegaOpen(false)}
      data-tone={megaOpen || mobileOpen ? "light" : tone}
      className="nav-veil sticky top-0 z-50 w-full"
    >
      <div className="container-apple flex h-[52px] items-center justify-between gap-3">
        {/* Left: IPHOTOGRAPHZ logo (Ordinary Staysout) */}
        <Link
          href="/"
          aria-label="IPHOTOGRAPHZ — home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded-sm"
        >
          {/* Two layers, so the letters in the box can step aside while the About opening's
              big "I" flies in (AboutCinema) */}
          <span data-nav-logo className="nav-tone-logo relative block">
            <Image
              src="/brand/iphotographz-ir-frame.png"
              alt="IPHOTOGRAPHZ — Ordinary Staysout"
              width={1058}
              height={167}
              priority
              className="h-[30px] w-auto max-w-none sm:h-[37px]"
            />
            <Image
              src="/brand/iphotographz-ir-letters.png"
              alt=""
              width={1058}
              height={167}
              priority
              className="nav-logo-letters absolute inset-0 h-full w-full"
            />
          </span>
        </Link>

        {/* Center: Desktop nav links */}
        <nav
          aria-label="Main navigation"
          // Tamil labels are longer: show the pill from 1280px, use the menu button below that.
          className={cn("nav-glass hidden", locale === "ta" ? "xl:flex" : "lg:flex")}
          onMouseLeave={() => setHoverId(null)}
        >
          {navLinks.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === "portfolio" && pathname.startsWith("/portfolio"));
            // The glass lens sits under the hovered link, or else the current section.
            const lensHere = hoverId ? hoverId === item.id : megaOpen ? !!item.hasMega : isActive;
            const lens = lensHere ? (
              <motion.span
                layoutId="nav-glass-lens"
                aria-hidden="true"
                className="nav-glass-lens"
                transition={{ type: "spring", bounce: 0.28, duration: 0.5 }}
              />
            ) : null;

            if (item.hasMega) {
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    setMegaOpen(true);
                    setHoverId(item.id);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    onClick={() => setMegaOpen((v) => !v)}
                    data-on={lensHere}
                    className="nav-glass-link cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
                  >
                    {lens}
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        megaOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                data-on={lensHere}
                aria-current={isActive ? "true" : undefined}
                onMouseEnter={() => {
                  setHoverId(item.id);
                  setMegaOpen(false);
                }}
                onFocus={() => setHoverId(item.id)}
                className="nav-glass-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
              >
                {lens}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Locale toggle + WhatsApp + Book CTA + Mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language: glass segmented switch with a sliding lens */}
          <div
            role="group"
            aria-label="Language switcher"
            className="nav-glass nav-lang flex"
            onMouseLeave={() => setLangHover(null)}
          >
            {(["en", "ta"] as const).map((code) => {
              const lensHere = langHover ? langHover === code : locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={locale === code}
                  aria-label={code === "en" ? "English" : "தமிழ்"}
                  onClick={() => switchLocale(code)}
                  onMouseEnter={() => setLangHover(code)}
                  data-on={lensHere}
                  className="nav-glass-link nav-lang-option cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
                >
                  {lensHere && (
                    <motion.span
                      layoutId="nav-lang-lens"
                      aria-hidden="true"
                      className="nav-glass-lens"
                      transition={{ type: "spring", bounce: 0.3, duration: 0.45 }}
                    />
                  )}
                  {code === "en" ? "EN" : "த"}
                </button>
              );
            })}
          </div>

          {/* Book: glass capsule with a light sweep and a turning arrow */}
          <Link href="/#booking" className="nav-book group hidden sm:inline-flex">
            <span className="nav-book-sheen" aria-hidden="true" />
            <span className="relative">{t("bookCta")}</span>
            <span className="nav-book-icon" aria-hidden="true">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t("menuAria")}
            className={cn("nav-tone-ink inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] hover:bg-black/5", locale === "ta" ? "xl:hidden" : "lg:hidden", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]")}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* The big "I" of the About opening flies through here, into the logo's box (AboutCinema) */}
      <div
        id="nav-logo-flight"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-[1] h-0 w-full"
      />

      {/* Portfolio panel: editorial serif index + live photo preview, on glass */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="pointer-events-none absolute inset-x-0 top-[52px] hidden px-4 lg:block"
          >
            {/* pt-2 is a hover bridge from the bar to the card; only the card area keeps the panel open */}
            <div className="pointer-events-auto mx-auto max-w-[860px] pt-2">
            <div className="mega-glass p-6">
              <div className="flex gap-7">
                {/* Categories */}
                <div className="min-w-0 flex-1">
                  <p className="mega-eyebrow">{t("portfolio")}</p>
                  <ol className="mt-3 columns-2 gap-x-7" onMouseLeave={() => setPreviewSlug("all")}>
                    {[{ slug: "all", name: t("allWorks"), count: totalPhotosCount }, ...categories].map((cat, i) => (
                      <li key={cat.slug} className="break-inside-avoid">
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(cat.slug)}
                          onMouseEnter={() => setPreviewSlug(cat.slug)}
                          onFocus={() => setPreviewSlug(cat.slug)}
                          data-on={previewSlug === cat.slug}
                          className="mega-cat group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
                        >
                          <span className="mega-cat-num">{String(i + 1).padStart(2, "0")}</span>
                          <span className="mega-cat-name">{cat.name}</span>
                          <span className="mega-cat-count">{cat.count}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Portrait preview of the hovered category */}
                <div className="relative aspect-[4/5] w-[188px] shrink-0 overflow-hidden rounded-[18px] bg-black/5">
                  <AnimatePresence initial={false}>
                    {previewImage && (
                      <motion.div
                        key={previewImage}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                      >
                        <Image src={previewImage} alt="" fill sizes="190px" className="object-cover" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6),transparent_50%)]" />
                  <p className="mega-preview-name">{previewName}</p>
                </div>
              </div>

              {/* Featured collections strip + all albums */}
              <div className="mt-5 border-t border-black/[0.07] pt-4">
                <p className="mega-eyebrow">{t("featuredStories")}</p>
              </div>
              <div className="mt-2 flex items-center gap-4">
                <ul className="-ml-1.5 flex min-w-0 flex-1 gap-1">
                  {featuredAlbums.slice(0, 3).map((alb) => (
                    <li key={alb.slug} className="min-w-0 flex-1">
                      <Link
                        href={`/portfolio/${alb.slug}`}
                        onClick={() => setMegaOpen(false)}
                        title={alb.title}
                        className="mega-story group"
                      >
                        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[10px] bg-black/5">
                          <Image
                            src={alb.coverImage.url}
                            alt={alb.coverImage.alt || alb.title}
                            fill
                            sizes="36px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mega-story-title">{alb.title}</span>
                          <span className="mega-story-city">{alb.city}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/portfolio" onClick={() => setMegaOpen(false)} className="mega-all shrink-0">
                  {t("viewAllAlbums").replace(/\s*›\s*$/, "")}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                </Link>
              </div>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "fixed inset-0 z-[100] flex flex-col justify-between bg-white/95 backdrop-blur-2xl p-6",
              locale === "ta" ? "xl:hidden" : "lg:hidden"
            )}
          >
            <div className="flex items-center justify-between">
              <Image
                src="/brand/iphotographz-ir.png"
                alt="IPHOTOGRAPHZ — Ordinary Staysout"
                width={1058}
                height={167}
                className="h-[30px] w-auto max-w-none sm:h-[37px]"
              />
              <GlassIconButton
                variant="glass-dark"
                size="md"
                aria-label={t("closeMenuAria")}
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </GlassIconButton>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-3">
              {allLinks.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.id === "portfolio" ? "/portfolio" : item.href}
                    onClick={(e) =>
                      item.id === "portfolio" ? setMobileOpen(false) : goFromMenu(e, item.href)
                    }
                    className="block py-1 font-display text-[28px] font-medium leading-tight tracking-tight text-[var(--ink)] hover:opacity-60"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[var(--hairline)]/60 pt-5">
              <div className="flex gap-3">
                <GlassButton
                  variant="gloss-ink"
                  size="lg"
                  className="flex-1"
                  asChild
                >
                  <Link href="/#booking" onClick={(e) => goFromMenu(e, "/#booking")}>
                    {t("bookCta")}
                  </Link>
                </GlassButton>
                <GlassButton
                  variant="gloss-whatsapp"
                  size="lg"
                  icon={<WhatsAppLogo className="h-5 w-5" />}
                  iconPosition="left"
                  asChild
                >
                  <a
                    href={buildWhatsAppUrl(whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </GlassButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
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

const SECTION_IDS = ["home", "about", "portfolio", "services", "reviews", "contact"];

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

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    onMenuOpenChange?.(mobileOpen);
  }, [mobileOpen, onMenuOpenChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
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

  const switchLocale = (targetLocale: "en" | "ta") => {
    if (targetLocale === locale) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace(`${pathname}${hash}`, { locale: targetLocale });
  };

  const navLinks = [
    { id: "home", label: t("home"), href: "/#home" },
    { id: "about", label: t("about"), href: "/#about" },
    { id: "portfolio", label: t("portfolio"), href: "/#portfolio", hasMega: true },
    { id: "services", label: t("services"), href: "/#services" },
    { id: "reviews", label: t("reviews"), href: "/#reviews" },
    { id: "contact", label: t("contact"), href: "/#contact" },
  ];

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

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setMegaOpen(false)}
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled || megaOpen
          ? "bg-white/75 backdrop-blur-xl backdrop-saturate-[180%] border-b border-[var(--hairline)]/80"
          : "bg-white/72 backdrop-blur-xl backdrop-saturate-[180%] border-b border-transparent"
      )}
    >
      <div className="container-apple flex h-[52px] items-center justify-between gap-3">
        {/* Left: Monogram + IRAI wordmark + Photographz */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--ink)]/15 bg-[var(--surface)] text-[11px] font-wordmark font-bold tracking-tight text-[var(--ink)] shadow-xs"
          >
            IR
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="font-wordmark text-[21px] font-semibold leading-none tracking-tight text-[var(--ink)]">
              IRAI
            </span>
            <span className="hidden sm:inline text-[12px] font-medium text-[var(--muted)]">
              Photographz
            </span>
          </span>
        </Link>

        {/* Center: Desktop nav links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === "portfolio" && pathname.startsWith("/portfolio"));

            if (item.hasMega) {
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    onClick={() => setMegaOpen((v) => !v)}
                    className={cn(
                      "relative inline-flex items-center gap-1 py-2 text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded",
                      isActive ? "text-[var(--ink)]" : "text-[var(--ink)]/80 hover:text-[var(--ink)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        megaOpen && "rotate-180"
                      )}
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--gold)]"
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded",
                  isActive ? "text-[var(--ink)]" : "text-[var(--ink)]/80 hover:text-[var(--ink)]"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--gold)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Locale toggle + WhatsApp + Book CTA + Mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          {/* EN | த Glass-dark toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="glass-btn glass-btn-glass-dark h-[34px] px-1 text-[12px] font-semibold"
          >
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={cn(
                "rounded-full px-2 py-1 transition-colors cursor-pointer",
                locale === "en"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink)]/75 hover:text-[var(--ink)]"
              )}
            >
              EN
            </button>
            <span className="text-[var(--hairline)]">|</span>
            <button
              type="button"
              onClick={() => switchLocale("ta")}
              className={cn(
                "rounded-full px-2 py-1 transition-colors cursor-pointer",
                locale === "ta"
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--ink)]/75 hover:text-[var(--ink)]"
              )}
            >
              த
            </button>
          </div>

          <GlassIconButton
            variant="glass-dark"
            size="sm"
            aria-label={t("whatsappAria")}
            asChild
            className="hidden sm:inline-flex"
          >
            <a
              href={buildWhatsAppUrl(whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4 text-[var(--whatsapp)]" />
            </a>
          </GlassIconButton>

          <GlassButton
            variant="gloss-ink"
            size="sm"
            asChild
            className="hidden sm:inline-flex"
          >
            <Link href="/#contact">{t("bookCta")}</Link>
          </GlassButton>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t("menuAria")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] hover:bg-black/5 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Apple-style Portfolio Mega Panel */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-[52px] border-b border-[var(--hairline)] bg-white/90 backdrop-blur-2xl backdrop-saturate-[180%] shadow-xl"
          >
            <div className="container-apple grid grid-cols-12 gap-8 py-8">
              <div className="col-span-5 space-y-3">
                <p className="eyebrow-gold">{t("portfolio")}</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick("all")}
                    className="flex items-center justify-between rounded-lg py-1.5 text-left text-[15px] font-medium text-[var(--ink)] hover:text-[var(--link)] cursor-pointer"
                  >
                    <span>{t("allWorks")}</span>
                    <span className="text-xs text-[var(--subtle)]">{totalPhotosCount}</span>
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => handleCategoryClick(cat.slug)}
                      className="flex items-center justify-between rounded-lg py-1.5 text-left text-[15px] font-medium text-[var(--ink)] hover:text-[var(--link)] cursor-pointer"
                    >
                      <span className="truncate pr-2">{cat.name}</span>
                      <span className="text-xs text-[var(--subtle)]">{cat.count}</span>
                    </button>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/portfolio"
                    onClick={() => setMegaOpen(false)}
                    className="text-[14px] font-medium text-[var(--link)] hover:underline"
                  >
                    {t("viewAllAlbums")}
                  </Link>
                </div>
              </div>

              <div className="col-span-7 space-y-3">
                <p className="eyebrow-gold">{t("featuredStories")}</p>
                <div className="grid grid-cols-3 gap-4">
                  {featuredAlbums.slice(0, 3).map((alb) => (
                    <Link
                      key={alb.slug}
                      href={`/portfolio/${alb.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group space-y-2"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-black/5">
                        <Image
                          src={alb.coverImage.url}
                          alt={alb.coverImage.alt || alb.title}
                          fill
                          sizes="220px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-[var(--ink)] group-hover:text-[var(--link)] truncate">
                          {alb.title}
                        </p>
                        <p className="text-[12px] text-[var(--muted)] truncate">
                          {alb.city}
                        </p>
                      </div>
                    </Link>
                  ))}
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
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-white/95 backdrop-blur-2xl p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-wordmark text-2xl font-semibold text-[var(--ink)]">
                IRAI <span className="font-sans text-sm font-medium text-[var(--muted)]">Photographz</span>
              </span>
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
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.id === "portfolio" ? "/portfolio" : item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-[30px] font-semibold leading-tight tracking-tight text-[var(--ink)] hover:text-[var(--gold)]"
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
                  <Link href="/#contact" onClick={() => setMobileOpen(false)}>
                    {t("bookCta")}
                  </Link>
                </GlassButton>
                <GlassButton
                  variant="gloss-whatsapp"
                  size="lg"
                  icon={<MessageCircle className="h-5 w-5" />}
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

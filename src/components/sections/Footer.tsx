"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { buildWhatsAppUrl, isPlaceholderLink } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Footer({ settings }: { settings: SiteSettingsData }) {
  const t = useTranslations("footer");
  const celebrations = t.raw("celebrations") as string[];
  const experience = t.raw("experience") as Array<{
    label: string;
    href: string;
  }>;

  const [guideEmail, setGuideEmail] = useState("");
  const [guideSent, setGuideSent] = useState(false);
  const [openCol, setOpenCol] = useState<string | null>(null);

  const toggleCol = (key: string) =>
    setOpenCol((prev) => (prev === key ? null : key));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGuideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideEmail.includes("@")) return;
    setGuideSent(true);
    setGuideEmail("");
  };

  const socialLinks = [
    {
      label: "Instagram",
      icon: InstagramIcon,
      href: isPlaceholderLink(settings.instagramUrl)
        ? "https://instagram.com"
        : settings.instagramUrl,
    },
    {
      label: "WhatsApp",
      icon: MessageCircle,
      href: buildWhatsAppUrl(settings.whatsappNumber),
    },
    {
      label: "YouTube",
      icon: YoutubeIcon,
      href: isPlaceholderLink(settings.youtubeUrl)
        ? "https://youtube.com"
        : settings.youtubeUrl,
    },
    {
      label: "Facebook",
      icon: FacebookIcon,
      href: isPlaceholderLink(settings.facebookUrl)
        ? "https://facebook.com"
        : settings.facebookUrl,
    },
  ];

  return (
    <footer
      id="site-footer"
      className="border-t border-[var(--hairline)]/80 bg-[var(--bg)] text-[12px] leading-[1.5] text-[var(--muted)]"
    >
      <div className="container-apple py-10 space-y-7">
        {/* Top Fine-Print Line */}
        <p className="border-b border-[var(--hairline)]/70 pb-5 text-[12px] text-[var(--subtle)]">
          {t("finePrint")}
        </p>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--ink)]/15 bg-white font-wordmark text-[10px] font-bold">
            IR
          </span>
          <span aria-hidden="true" className="text-[var(--subtle)]">
            ›
          </span>
          <span className="font-medium">{t("breadcrumb")}</span>
        </div>

        {/* 4 Columns (Apple Mobile Accordions -> 4-col Desktop Grid) */}
        <div className="grid gap-0 md:gap-8 md:grid-cols-2 lg:grid-cols-4 border-y border-[var(--hairline)]/60 md:border-y-0 py-2 md:py-0">
          {/* Column 1: Celebrations */}
          <div className="border-b border-[var(--hairline)]/60 md:border-b-0 py-3 md:py-0">
            <button
              type="button"
              onClick={() => toggleCol("celebrations")}
              aria-expanded={openCol === "celebrations"}
              className="flex w-full items-center justify-between text-left text-[12px] font-semibold text-[var(--ink)] md:cursor-default"
            >
              <span>{t("celebrationsTitle")}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 md:hidden transition-transform",
                  openCol === "celebrations" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-2.5 space-y-1.5",
                openCol === "celebrations" ? "block" : "hidden md:block"
              )}
            >
              {celebrations.map((c) => (
                <li key={c}>
                  <Link
                    href="/#portfolio"
                    className="hover:text-[var(--ink)] hover:underline"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Experience */}
          <div className="border-b border-[var(--hairline)]/60 md:border-b-0 py-3 md:py-0">
            <button
              type="button"
              onClick={() => toggleCol("experience")}
              aria-expanded={openCol === "experience"}
              className="flex w-full items-center justify-between text-left text-[12px] font-semibold text-[var(--ink)] md:cursor-default"
            >
              <span>{t("experienceTitle")}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 md:hidden transition-transform",
                  openCol === "experience" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-2.5 space-y-1.5",
                openCol === "experience" ? "block" : "hidden md:block"
              )}
            >
              {experience.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[var(--ink)] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Atelier Desk */}
          <div className="border-b border-[var(--hairline)]/60 md:border-b-0 py-3 md:py-0">
            <button
              type="button"
              onClick={() => toggleCol("atelier")}
              aria-expanded={openCol === "atelier"}
              className="flex w-full items-center justify-between text-left text-[12px] font-semibold text-[var(--ink)] md:cursor-default"
            >
              <span>{t("atelierTitle")}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 md:hidden transition-transform",
                  openCol === "atelier" && "rotate-180"
                )}
              />
            </button>
            <div
              className={cn(
                "mt-2.5 space-y-2.5",
                openCol === "atelier" ? "block" : "hidden md:block"
              )}
            >
              <div>
                <p className="font-semibold text-[var(--ink)]">
                  {t("atelierFlagship")}
                </p>
                <p>{settings.studioAddress}</p>
              </div>
              <p>
                <a
                  href={buildWhatsAppUrl(settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--link)] hover:underline"
                >
                  {t("atelierWhatsApp")}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[var(--ink)] hover:underline"
                >
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Wedding Guide 2026/27 */}
          <div className="py-3 md:py-0 space-y-2.5">
            <p className="text-[12px] font-semibold text-[var(--ink)]">
              {t("guideTitle")}
            </p>
            <p className="text-[12px] text-[var(--muted)]">{t("guideDesc")}</p>
            {guideSent ? (
              <p className="text-[12px] font-medium text-[#15803d]">
                {t("guideSuccess")}
              </p>
            ) : (
              <form onSubmit={handleGuideSubmit} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={guideEmail}
                  onChange={(e) => setGuideEmail(e.target.value)}
                  placeholder={t("guidePlaceholder")}
                  aria-label={t("guideTitle")}
                  className="h-9 min-w-0 flex-1 rounded-full border border-[var(--hairline)] bg-white px-3.5 text-[12px] text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
                />
                <GlassButton type="submit" variant="gloss-ink" size="sm">
                  {t("guideButton")}
                </GlassButton>
              </form>
            )}
          </div>
        </div>

        {/* Social Row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {socialLinks.map((soc) => {
            const Icon = soc.icon;
            return (
              <GlassIconButton
                key={soc.label}
                variant="glass-dark"
                size="sm"
                aria-label={soc.label}
                asChild
              >
                <a href={soc.href} target="_blank" rel="noopener noreferrer">
                  <Icon className="h-4 w-4 text-[var(--ink)]" />
                </a>
              </GlassIconButton>
            );
          })}
        </div>

        {/* Bottom Legal & Back to Top Row */}
        <div className="flex flex-col gap-3 border-t border-[var(--hairline)]/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{t("copyright")}</span>
            <Link href="/#contact" className="hover:text-[var(--ink)] hover:underline">
              {t("privacy")}
            </Link>
            <Link href="/#contact" className="hover:text-[var(--ink)] hover:underline">
              {t("terms")}
            </Link>
            <Link href="/#about" className="hover:text-[var(--ink)] hover:underline">
              {t("archival")}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span>{t("location")}</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="font-medium text-[var(--ink)] hover:text-[var(--link)] cursor-pointer"
            >
              {t("backToTop")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

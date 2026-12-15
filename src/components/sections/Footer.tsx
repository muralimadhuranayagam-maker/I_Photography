"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUp, ChevronDown, Mail, MapPin } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/BrandIcons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WhatsAppLogo } from "@/components/ui/FloatingWhatsApp";
import { buildWhatsAppUrl, isPlaceholderLink } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/lib/types";
import { cn } from "@/lib/utils";

const linkClass =
  "rounded-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/** A list of links: folds away on phones, always open from tablet size up. */
function LinkColumn({
  id,
  title,
  links,
}: {
  id: string;
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/12 md:border-0">
      <h2 className="font-display text-[16px] font-medium text-white">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between py-5 text-left md:hidden"
        >
          {title}
          <ChevronDown
            aria-hidden="true"
            className={cn("h-5 w-5 text-white/50 transition-transform", open && "rotate-180")}
          />
        </button>
        <span className="hidden md:block">{title}</span>
      </h2>
      <ul id={id} className={cn("space-y-3 pb-6 md:mt-6 md:block md:pb-0", !open && "hidden")}>
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ settings }: { settings: SiteSettingsData }) {
  const t = useTranslations("footer");
  const celebrations = t.raw("celebrations") as string[];
  const experience = t.raw("experience") as Array<{ label: string; href: string }>;

  const socialLinks = [
    {
      label: "Instagram",
      className: "social-instagram",
      icon: InstagramIcon,
      href: isPlaceholderLink(settings.instagramUrl)
        ? "https://instagram.com"
        : settings.instagramUrl,
    },
    {
      label: "WhatsApp",
      className: "social-whatsapp",
      icon: WhatsAppLogo,
      href: buildWhatsAppUrl(settings.whatsappNumber),
    },
    {
      label: "YouTube",
      className: "social-youtube",
      icon: YoutubeIcon,
      href: isPlaceholderLink(settings.youtubeUrl)
        ? "https://youtube.com"
        : settings.youtubeUrl,
    },
    {
      label: "Facebook",
      className: "social-facebook",
      icon: FacebookIcon,
      href: isPlaceholderLink(settings.facebookUrl)
        ? "https://facebook.com"
        : settings.facebookUrl,
    },
  ];

  return (
    <footer
      id="site-footer"
      className="bg-[#0a0a0a] text-[15px] leading-[1.6] text-white/60"
    >
      <div className="container-apple pb-8 pt-16 md:pb-10 md:pt-24">
        {/* Wedding guide: asked for on WhatsApp, so every request reaches the studio */}
        <div className="flex flex-col gap-7 border-b border-white/12 pb-12 md:flex-row md:items-center md:justify-between md:gap-12 md:pb-16">
          <div className="min-w-0">
            <h2 className="font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-white md:text-[36px]">
              {t("guideTitle")}
            </h2>
            <p className="mt-3 max-w-lg text-[16px]">{t("guideDesc")}</p>
          </div>
          <a
            href={buildWhatsAppUrl(settings.whatsappNumber, t("guideMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-white px-7 py-3 text-[15px] font-medium text-[#0a0a0a] transition-colors hover:bg-[#e4e4e4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
          >
            <WhatsAppLogo className="h-[19px] w-[19px] shrink-0 text-[#1da851]" />
            {t("guideButton")}
          </a>
        </div>

        <div className="grid pt-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14 md:pt-16 lg:grid-cols-[1.45fr_1fr_1.1fr_1.2fr]">
          {/* Brand and social links */}
          <div className="pb-10 md:pb-0 lg:pt-11">
            <Link
              href="/"
              className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/brand/iphotographz-logo.png"
                alt="IPHOTOGRAPHZ, Ordinary Staysout"
                width={447}
                height={81}
                className="h-auto w-[212px] invert"
              />
            </Link>
            <p className="mt-6 max-w-[270px]">{t("tagline")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, className, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={cn("social-icon", className)}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="contents max-md:block max-md:border-t max-md:border-white/12">
            <LinkColumn
              id="footer-celebrations"
              title={t("celebrationsTitle")}
              links={celebrations.map((label) => ({ label, href: "/#portfolio" }))}
            />
            <LinkColumn id="footer-experience" title={t("experienceTitle")} links={experience} />
          </div>

          {/* Studio */}
          <div className="min-w-0 pt-10 md:pt-0">
            <h2 className="font-display text-[16px] font-medium text-white">{t("studioTitle")}</h2>
            <ul className="mt-5 space-y-4 md:mt-6">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-[3px] h-[18px] w-[18px] shrink-0 text-white/40" />
                <span>{settings.studioAddress}</span>
              </li>
              <li className="flex gap-3">
                <WhatsAppLogo className="mt-[3px] h-[18px] w-[18px] shrink-0 text-white/40" />
                <a
                  href={buildWhatsAppUrl(settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t("studioWhatsApp")}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-[3px] h-[18px] w-[18px] shrink-0 text-white/40" />
                <a href={`mailto:${settings.email}`} className={cn("min-w-0 break-words", linkClass)}>
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/12 pt-7 text-[13px] text-white/50 md:mt-20 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-x-7">
            <span>{t("copyright")}</span>
            <span className="flex flex-wrap gap-x-7 gap-y-2">
              <Link href="/#contact" className={linkClass}>
                {t("privacy")}
              </Link>
              <Link href="/#contact" className={linkClass}>
                {t("terms")}
              </Link>
            </span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex shrink-0 cursor-pointer whitespace-nowrap items-center gap-3 self-start rounded-full text-[14px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
          >
            {t("backToTop")}
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors group-hover:bg-white group-hover:text-[#0a0a0a]">
              <ArrowUp aria-hidden="true" className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { MonoHeading } from "@/components/ui/MonoHeading";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteSettingsData } from "@/lib/types";

/** Values still set to a CMS placeholder like "[PHONE]" are shown as text, not links. */
const isPlaceholder = (v?: string) => !v || v.trim().startsWith("[");

/** "917806996699" -> "+91 78069 96699" (other formats are shown as given, with a +) */
function formatIndianNumber(raw: string) {
  const d = raw.replace(/[^\d]/g, "");
  if (d.length === 12 && d.startsWith("91")) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return `+${d}`;
}

export function ContactSection({ settings }: { settings: SiteSettingsData }) {
  const t = useTranslations("contactInfo");

  const mapQuery = encodeURIComponent(settings.studioAddress);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  // iwloc=near hides Google's white place card; the address sits in our own caption instead
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=m&z=15&iwloc=near&output=embed`;

  const rows: Array<{ label: string; value: string; href?: string; external?: boolean }> = [
    { label: t("studio"), value: settings.studioAddress, href: directionsUrl, external: true },
    {
      label: t("phone"),
      value: settings.phone,
      href: isPlaceholder(settings.phone) ? undefined : `tel:${settings.phone.replace(/\s/g, "")}`,
    },
    { label: t("email"), value: settings.email, href: `mailto:${settings.email}` },
    {
      label: t("whatsapp"),
      value: isPlaceholder(settings.whatsappNumber) ? settings.whatsappNumber : formatIndianNumber(settings.whatsappNumber),
      href: buildWhatsAppUrl(settings.whatsappNumber),
      external: true,
    },
    { label: t("hours"), value: settings.studioHours },
  ];

  const socials = [
    { label: "Instagram", href: settings.instagramUrl },
    { label: "YouTube", href: settings.youtubeUrl },
    { label: "Facebook", href: settings.facebookUrl },
  ].filter((s) => !isPlaceholder(s.href));

  return (
    <section id="contact" className="mono-section bg-white">
      <div className="container-apple grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <MonoHeading
              index="08"
              label={t("label")}
              title={t("title")}
              titleSoft={t("titleSoft")}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="ci-list mt-12 divide-y divide-[#e6e6e6] border-y border-[#e6e6e6]">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[110px_1fr] gap-4 py-5 sm:grid-cols-[140px_1fr]">
                  <dt className="field-label pt-0.5">{r.label}</dt>
                  <dd className="text-[15px] leading-relaxed text-[#0a0a0a] break-words">
                    {r.href ? (
                      <a
                        href={r.href}
                        target={r.external ? "_blank" : undefined}
                        rel={r.external ? "noopener noreferrer" : undefined}
                        className="underline-offset-4 hover:underline"
                      >
                        {r.value}
                      </a>
                    ) : (
                      r.value
                    )}
                  </dd>
                </div>
              ))}
              {socials.length > 0 && (
                <div className="grid grid-cols-[110px_1fr] gap-4 py-5 sm:grid-cols-[140px_1fr]">
                  <dt className="field-label pt-0.5">{t("follow")}</dt>
                  <dd className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-[#0a0a0a]">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                      >
                        {s.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={0.1} className="min-w-0 lg:col-span-7 lg:self-end">
          <figure className="map-card">
            <div className="map-frame">
              <iframe
                title={t("mapAlt")}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-iframe"
              />
              {/* Phones: the map is a preview; tapping opens Google Maps, and page scrolling never gets stuck on it */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("directions")}
                className="absolute inset-0 z-[3] sm:hidden"
              />
              <span className="map-chip" aria-hidden="true">
                <span className="map-chip-dot" />
                {t("studio")}
              </span>
            </div>

            <figcaption className="map-info">
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="map-pin" aria-hidden="true">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="map-name">IRAI Photographz</p>
                  <p className="map-address">{settings.studioAddress}</p>
                  {!isPlaceholder(settings.studioHours) && (
                    <p className="map-hours">
                      <Clock className="h-3.5 w-3.5" />
                      {settings.studioHours}
                    </p>
                  )}
                </div>
              </div>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="map-go">
                <span>{t("directions")}</span>
                <span className="map-go-icon" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </a>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

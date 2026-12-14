"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCtaBand({
  backdropImage,
  whatsappNumber,
}: {
  backdropImage: string;
  whatsappNumber: string;
}) {
  const t = useTranslations("ctaBand");

  return (
    <section className="relative overflow-hidden bg-black py-24 sm:py-32 text-white">
      {/* Faint, blurred portfolio image backdrop */}
      <Image
        src={backdropImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30 blur-md scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/85"
      />

      <div className="container-apple relative z-10 text-center">
        <Reveal>
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[var(--whatsapp)] animate-pulse" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/90">
                {t("eyebrow")}
              </span>
            </div>

            <h2 className="text-[40px] sm:text-[56px] md:text-[64px] font-bold leading-[1.06] tracking-[-0.02em]">
              <span className="block text-white">{t("lineOne")}</span>
              <span className="block text-[#e9cf94]">{t("lineTwo")}</span>
            </h2>

            <p className="mx-auto max-w-xl text-[16px] sm:text-[18px] leading-[1.55] text-white/75">
              {t("body")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <GlassButton
                variant="gloss-gold"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
                asChild
              >
                <a href="#contact">{t("primaryCta")}</a>
              </GlassButton>

              <GlassButton
                variant="glass"
                size="lg"
                icon={<MessageCircle className="h-4 w-4" />}
                iconPosition="left"
                asChild
              >
                <a
                  href={buildWhatsAppUrl(whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("secondaryCta")}
                </a>
              </GlassButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

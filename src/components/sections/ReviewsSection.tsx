"use client";

import React from "react";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Carousel } from "@/components/ui/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import type { ReviewItem } from "@/lib/types";

export function ReviewsSection({ reviews }: { reviews: ReviewItem[] }) {
  const t = useTranslations("reviews");

  return (
    <section id="reviews" className="section-pad bg-[var(--surface)]">
      <div className="container-apple mb-10">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titlePrimary={t("titlePrimary")}
            titleMuted={t("titleMuted")}
          />
        </Reveal>
      </div>

      <Carousel
        prevAriaLabel={t("prevReview")}
        nextAriaLabel={t("nextReview")}
      >
        {reviews.map((rev) => (
          <article
            key={rev.id}
            className="card-apple snap-start flex w-[310px] sm:w-[400px] shrink-0 flex-col justify-between border border-black/[0.04] bg-[var(--bg)] p-7 sm:p-8"
          >
            <div className="space-y-5">
              {/* Gold 5-star row */}
              <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]"
                  />
                ))}
              </div>

              {/* Quote in 19px regular (NO italics) */}
              <p className="text-[17px] sm:text-[19px] font-normal leading-[1.52] text-[var(--ink)]">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>

            {/* Footer with 40px round avatar */}
            <div className="mt-7 flex items-center gap-3.5 border-t border-[var(--hairline)]/60 pt-5">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-[var(--ink)]"
                style={{ backgroundColor: rev.tint }}
              >
                {rev.initial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-[var(--ink)]">
                  {rev.coupleNames}
                </p>
                <p className="truncate text-[12px] font-semibold text-[var(--gold)]">
                  {rev.weddingType}
                </p>
                <p className="truncate text-[12px] text-[var(--subtle)]">
                  {rev.venue}
                </p>
              </div>
            </div>
          </article>
        ))}
      </Carousel>

      {/* Glass-dark rating capsule */}
      <div className="container-apple mt-10 flex justify-center">
        <Reveal delay={0.1}>
          <div className="glass-btn glass-btn-glass-dark h-auto min-h-[44px] flex-wrap justify-center px-5 py-2.5 text-center text-[13px] sm:text-[14px] !whitespace-normal">
            <span className="inline-flex items-center gap-0.5 text-[var(--gold)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <strong className="font-semibold text-[var(--ink)]">
              {t("pillScore")}
            </strong>
            <span className="text-[var(--muted)]">{t("pillText")}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

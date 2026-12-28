"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { ReviewItem } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Reviews as a score board: average score, star bars, a short summary, filters and review cards.
 * The score, bars and filters are worked out from the reviews themselves, so they can never claim
 * more than what is on the page.
 */

const STARS = [5, 4, 3, 2, 1] as const;
const EASE = [0.2, 0.8, 0.2, 1] as const;

/** First match wins, so "Pre-wedding" is tested before "Wedding". */
const EVENTS = [
  { key: "preWedding", match: /pre[\s-]?wedding|பிரீ[\s-]?வெட்டிங்/i },
  { key: "babyShower", match: /baby[\s-]?shower|seemantham|valaikappu|வளைகாப்பு|சீமந்த/i },
  { key: "maternity", match: /maternity|தாய்மை/i },
  { key: "birthday", match: /birthday|பிறந்த\s?நாள்/i },
  { key: "engagement", match: /engagement|நிச்சயதார்த்த/i },
  { key: "wedding", match: /wedding|muhurtham|reception|திருமண|வரவேற்பு/i },
] as const;
type EventKey = (typeof EVENTS)[number]["key"];

/** Order of the filter buttons. */
const FILTER_ORDER: EventKey[] = ["wedding", "preWedding", "engagement", "babyShower", "maternity", "birthday"];

const eventOf = (review: ReviewItem): EventKey | undefined =>
  EVENTS.find((e) => e.match.test(review.weddingType))?.key;

/** How many cards show before "Show all": phones, then wider screens. */
const FIRST = { phone: 3, wide: 6 };

function Stars({ value, size, label }: { value: number; size: number; label: string }) {
  const row = (className: string) => (
    <span className={cn("flex w-max gap-[3px]", className)}>
      {STARS.map((n) => (
        <Star key={n} width={size} height={size} className="shrink-0 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
  return (
    <span role="img" aria-label={label} className="relative block w-max">
      {row("text-[#e3e3e6]")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        {row("text-[#f0a92b]")}
      </span>
    </span>
  );
}

function ReviewCard({ review, starsLabel }: { review: ReviewItem; starsLabel: string }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e6e6e9] bg-white">
      {review.photo && (
        <div className="relative aspect-[4/3] shrink-0 bg-[#f1f1f2] sm:aspect-square">
          <Image
            src={review.photo}
            alt={review.coupleNames}
            fill
            sizes="(min-width: 1280px) 250px, (min-width: 640px) 45vw, 90vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <Stars value={review.rating} size={16} label={starsLabel} />
        <blockquote className="mt-3 mb-5 break-words text-[15px] leading-[1.6] text-[#2a2a2a]">
          {review.quote}
        </blockquote>
        <p className="mt-auto break-words font-display text-[15px] font-medium text-[#0a0a0a]">
          {review.coupleNames}
        </p>
        <p className="mt-0.5 break-words text-[13px] leading-[1.5] text-[#6b6b6b]">
          {review.weddingType}
          {review.venue ? ` · ${review.venue}` : ""}
        </p>
      </div>
    </article>
  );
}

export function ReviewBoard({ reviews }: { reviews: ReviewItem[] }) {
  const t = useTranslations("reviewBoard");
  const reduce = !!useReducedMotion();
  const [filter, setFilter] = useState<EventKey | "all">("all");
  const [expanded, setExpanded] = useState(false);
  if (reviews.length === 0) return null;

  const total = reviews.length;
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / total;
  const score = average.toFixed(1);
  const present = FILTER_ORDER.filter((key) => reviews.some((r) => eventOf(r) === key));
  const filters: Array<EventKey | "all"> = present.length > 1 ? ["all", ...present] : [];
  const shown = filter === "all" ? reviews : reviews.filter((r) => eventOf(r) === filter);

  return (
    <div id="reviews" className="container-apple scroll-mt-24">
      <div className="grid gap-9 border-t border-[#e2e2e2] pt-14 sm:pt-20 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16 xl:gap-[72px]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono-label">{t("label")}</p>
          <h2 className="mono-title mt-5">
            {t("title")} <span className="inline-block text-[#9a9a9a]">{t("titleSoft")}</span>
          </h2>

          <p className="mt-8 font-display text-[84px] leading-none font-light tracking-[-0.04em] text-[#0a0a0a] tabular-nums">
            {score}
          </p>
          <div className="mt-4">
            <Stars value={average} size={21} label={t("stars", { score })} />
          </div>
          <p className="mt-3 text-[13px] text-[#6b6b6b]">{t("basedOn", { count: total })}</p>

          <ul className="mt-6 space-y-2.5">
            {STARS.map((n, i) => {
              const count = reviews.filter((r) => Math.round(r.rating) === n).length;
              return (
                <li
                  key={n}
                  aria-label={t("barLabel", { stars: n, count })}
                  className="flex items-center gap-3.5 text-[13px] tabular-nums"
                >
                  <span className="w-2 text-[#0a0a0a]">{n}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#f1f1f2]">
                    <motion.span
                      className="block h-full origin-left rounded-full bg-[#0a0a0a]"
                      style={{ width: `${(count / total) * 100}%` }}
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2 + i * 0.06, ease: EASE }}
                    />
                  </span>
                  <span className="w-5 text-right text-[#6b6b6b]">{count}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="min-w-0">
          <Reveal>
            <div className="rounded-[20px] bg-[#f6f6f7] p-6 sm:p-7">
              <p className="text-[12px] font-semibold tracking-[0.18em] text-[var(--gold)] uppercase">
                {t("summaryLabel")}
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#2a2a2a] sm:text-[16px]">{t("summary")}</p>
            </div>
          </Reveal>

          {filters.length > 0 && (
            <div role="group" aria-label={t("filterLabel")} className="mt-6 flex flex-wrap gap-2">
              {filters.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-full border px-5 text-[14px] transition-colors",
                    filter === key
                      ? "border-[#0a0a0a] bg-[#0a0a0a] text-white"
                      : "border-[#dcdce0] text-[#5c5c5c] hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
                  )}
                >
                  {t(`events.${key}`)}
                </button>
              ))}
            </div>
          )}

          <motion.ul
            key={filter}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {shown.map((review, i) => (
              <li
                key={review.id}
                className={cn(!expanded && (i >= FIRST.wide ? "hidden" : i >= FIRST.phone && "max-sm:hidden"))}
              >
                <ReviewCard review={review} starsLabel={t("stars", { score: review.rating })} />
              </li>
            ))}
          </motion.ul>

          {!expanded && shown.length > FIRST.phone && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className={cn(
                "mt-6 min-h-12 w-full cursor-pointer rounded-full border border-[#0a0a0a] px-7 text-[15px] font-medium text-[#0a0a0a] transition-colors hover:bg-[#0a0a0a] hover:text-white sm:w-auto",
                shown.length <= FIRST.wide && "sm:hidden"
              )}
            >
              {t("showAll", { count: shown.length })}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

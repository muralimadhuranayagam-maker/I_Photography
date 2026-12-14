"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

export function AnnouncementRibbon({ customText }: { customText?: string }) {
  const t = useTranslations("ribbon");
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 border-b border-[var(--hairline)]/50 bg-[var(--bg)] text-[var(--ink)]">
      <div className="container-apple flex min-h-[38px] items-center justify-center py-1.5 pr-10 text-center text-[13px] sm:text-[14px]">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--whatsapp)] animate-pulse"
          />
          <span className="text-[var(--ink)]">
            {customText || t("text")}
          </span>
          <a
            href="#contact"
            className="font-medium text-[var(--link)] hover:underline whitespace-nowrap"
          >
            {t("cta")}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={t("dismiss")}
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted)] hover:bg-black/5 hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp({
  whatsappNumber,
  hiddenByMenu = false,
}: {
  whatsappNumber: string;
  hiddenByMenu?: boolean;
}) {
  const t = useTranslations("floatingWhatsApp");
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setFooterInView(entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    obs.observe(footer);
    return () => obs.disconnect();
  }, []);

  const visible = !footerInView && !hiddenByMenu;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5"
        >
          {/* Tooltip */}
          <span className="pointer-events-none hidden sm:inline-block rounded-full bg-[var(--ink)]/90 px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 backdrop-blur-md">
            {t("tooltip")}
          </span>

          <div className="relative">
            {/* Soft 6s Pulse Ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[var(--whatsapp)]/35 animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite]"
            />

            <GlassIconButton
              variant="gloss-whatsapp"
              size="lg"
              aria-label={t("aria")}
              asChild
              className="relative"
            >
              <a
                href={buildWhatsAppUrl(whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-6 w-6" />
              </a>
            </GlassIconButton>

            {/* Notification Dot */}
            <span
              aria-hidden="true"
              className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#ff3b30]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

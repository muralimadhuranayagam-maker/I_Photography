"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useIsPhone } from "@/hooks/useIsPhone";

/** The WhatsApp mark (phone inside a speech bubble). */
export function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** The green rounded square behind the mark, shaped like an iPhone app icon. */
function WhatsAppTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="wa-tile-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.08" stopColor="#00ff68" />
          <stop offset="0.5" stopColor="#00e744" />
          <stop offset="1" stopColor="#00d21c" />
        </linearGradient>
      </defs>
      <path
        fill="url(#wa-tile-green)"
        d="M0 20C0 3.9 3.9 0 20 0H40C56.1 0 60 3.9 60 20V40C60 56.1 56.1 60 40 60H20C3.9 60 0 56.1 0 40Z"
      />
    </svg>
  );
}

const BUBBLE_DELAY_MS = 2000; // the greeting pops up this long after the button first appears
const TYPING_MS = 1400; // "typing…" dots before the message appears
const DISMISS_KEY = "wa-bubble-dismissed";

export function FloatingWhatsApp({
  whatsappNumber,
  hiddenByMenu = false,
  showFromId,
}: {
  whatsappNumber: string;
  hiddenByMenu?: boolean;
  /** Stay hidden until the visitor scrolls down to this element (and above it again). */
  showFromId?: string;
}) {
  const t = useTranslations("floatingWhatsApp");
  const reduce = useReducedMotion();
  const [footerInView, setFooterInView] = useState(false);
  const [bubbleState, setBubble] = useState<"hidden" | "typing" | "shown">("hidden");
  // No greeting on phones, it covered the page there. The button keeps its "1" and its waves.
  const isPhone = useIsPhone();
  const bubble = isPhone ? "hidden" : bubbleState;
  const [reached, setReached] = useState(!showFromId);

  // Hidden during the hero and the pinned About screen; appears as the statement comes up.
  useEffect(() => {
    if (!showFromId) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = document.getElementById(showFromId);
      setReached(el ? el.getBoundingClientRect().top < window.innerHeight * 0.75 : true);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [showFromId]);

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

  // Greeting bubble: once per visit (after the button first appears), until the visitor closes it.
  const [everShown, setEverShown] = useState(!showFromId);
  if (reached && !everShown) setEverShown(true);
  useEffect(() => {
    if (!everShown || sessionStorage.getItem(DISMISS_KEY)) return;
    const a = setTimeout(() => setBubble("typing"), BUBBLE_DELAY_MS);
    const b = setTimeout(() => setBubble("shown"), BUBBLE_DELAY_MS + TYPING_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [everShown]);

  const closeBubble = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setBubble("hidden");
  };

  const href = buildWhatsAppUrl(whatsappNumber);
  const visible = reached && !footerInView && !hiddenByMenu;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7"
        >
          {/* Greeting bubble, like an incoming chat */}
          <AnimatePresence>
            {bubble !== "hidden" && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.32, duration: 0.55 }}
                style={{ transformOrigin: "bottom right" }}
                className="wa-bubble"
              >
                <button type="button" onClick={closeBubble} aria-label={t("close")} className="wa-bubble-close">
                  <X className="h-3.5 w-3.5" />
                </button>
                <a href={href} target="_blank" rel="noopener noreferrer" onClick={closeBubble} className="block">
                  <div className="wa-bubble-head">
                    <span className="wa-bubble-avatar">
                      <BrandMark className="w-[24px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="wa-bubble-name">{t("name")}</span>
                      <span className="wa-bubble-status">
                        <span className="wa-online-dot" />
                        {bubble === "typing" ? t("typing") : t("status")}
                      </span>
                    </span>
                  </div>
                  <div className="wa-bubble-msg">
                    {bubble === "typing" ? (
                      <span className="wa-typing" aria-label={t("typing")}>
                        <span />
                        <span />
                        <span />
                      </span>
                    ) : (
                      <>
                        <p>{t("message")}</p>
                        <span className="wa-bubble-cta">
                          <WhatsAppLogo className="h-3.5 w-3.5" />
                          {t("cta")}
                        </span>
                      </>
                    )}
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The button */}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("aria")}
            onClick={closeBubble}
            className="wa-fab group"
          >
            <span aria-hidden="true" className="wa-ring" />
            <span aria-hidden="true" className="wa-ring wa-ring-2" />
            <WhatsAppTile className="wa-fab-tile" />
            <WhatsAppLogo className="wa-fab-logo" />
            {bubble !== "shown" && <span aria-hidden="true" className="wa-badge">1</span>}
            <span className="wa-fab-tip">{t("tooltip")}</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

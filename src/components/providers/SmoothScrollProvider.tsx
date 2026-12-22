"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

// The active Lenis instance (null when reduced motion is on), for programmatic scrolling elsewhere.
let activeLenis: Lenis | null = null;
export function getLenis() {
  return activeLenis;
}

/** Smoothly scroll to a section by id, leaving room for the sticky nav. */
export function scrollToSection(id: string, navOffset = 52) {
  const el = document.getElementById(id);
  if (!el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset: -navOffset });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleHashClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a[href*='#']");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const pathPart = href.slice(0, hashIndex);
      const hash = href.slice(hashIndex);
      if (
        pathPart &&
        pathPart !== window.location.pathname &&
        !(pathPart === "/" && (window.location.pathname === "/" || window.location.pathname === "/ta"))
      ) {
        return;
      }
      if (hash === "#home") {
        e.preventDefault();
        lenis.scrollTo(0);
        // no "#home" in the address: a refresh would jump 52px down (below the header)
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        return;
      }
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -64 });
        window.history.replaceState(null, "", hash);
      }
    };

    document.addEventListener("click", handleHashClick);

    return () => {
      document.removeEventListener("click", handleHashClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

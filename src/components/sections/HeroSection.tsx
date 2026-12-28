"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { animate, useMotionValue } from "motion/react";
import { HeroHeadline } from "@/components/sections/HeroHeadline";
import {
  GIMBAL_PIVOT_X,
  HeroFinale,
  ZOOM_S,
  type HeroFinaleHandle,
} from "@/components/sections/HeroFinale";
import { getLenis } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/* ---- Intro timing (tweak here) ---- */
const PLAYBACK_RATE = 1.3; // 1 = original speed; 1.3 turns the 4.8s clip into ~3.7s
const DROP_MS = 1400; // how long the gimbal takes to fall in from the top
const DROP_EASE = "cubic-bezier(.22,.61,.36,1)"; // gentle ease-out (no overshoot below the final spot)
const ROTATE_AFTER_MS = 1000; // start rotating this long into the fall → one fluid motion
const LOAD_TIMEOUT_MS = 6000; // video not ready by then → drop in the final pose instead
const ZOOM_AFTER_MS = 350; // hold the final pose this long, then zoom (see HeroFinale)
const AUTO_SCROLL_AFTER_MS = 2000; // after the zoom has settled, glide to the next section…
const AUTO_SCROLL_DURATION_S = 1.6; // …over this long (skipped if the visitor already scrolled/interacted)
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const NAV_HEIGHT = 52;

/**
 * pending  – gimbal waits above the frame (server render / before the video is ready)
 * dropping – gimbal falls in; the rotation clip starts partway through the fall
 * static   – fallback (autoplay blocked, slow network): final pose as a still image
 */
type Phase = "pending" | "dropping" | "static";

export function HeroSection() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const gimbalRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const shadowRef = useRef<HTMLImageElement>(null);
  const footageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HeroFinaleHandle>(null);

  const [phase, setPhase] = useState<Phase>("pending");
  // 0 → 1 across the whole gimbal intro (drop + rotation); the headline is choreographed on it
  const introProgress = useMotionValue(0);
  // 0 → 1 across the zoom that follows: gimbal moves back, headline comes forward
  const zoomTime = useMotionValue(0);

  // Intro: drop in from the top, rotate, then stay on the clip's last frame.
  // Plays on every page load / refresh.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Reduced motion is handled purely in CSS (motion-reduce:*): no intro at all.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      introProgress.set(1);
      zoomTime.set(1); // straight to the closing layout
      return;
    }

    let started = false;
    let rotateTimer: ReturnType<typeof setTimeout> | undefined;
    let dropAnim: Animation | undefined;
    let autoScrollTimer: ReturnType<typeof setTimeout> | undefined;
    let autoScrollRaf = 0;
    let rotating = false; // the real rotation playback has begun
    let raf = 0;
    let dropStartedAt = 0; // performance.now() when the drop really began
    let finishAnim: { stop: () => void } | undefined;

    /** Headline clock: wall time during the fall, then the video's own playhead (stays in sync if it stutters). */
    const tick = () => {
      const rotateS = ROTATE_AFTER_MS / 1000;
      const clipS = (video.duration || 4.8) / PLAYBACK_RATE;
      let t = (performance.now() - dropStartedAt) / 1000;
      if (rotating && video.currentTime > 0) t = Math.max(rotateS + video.currentTime / PLAYBACK_RATE, Math.min(t, rotateS));
      else t = Math.min(t, rotateS + 0.05); // waiting for the clip to start: hold at the hand-off
      introProgress.set(Math.min(0.999, t / (rotateS + clipS)));
      raf = requestAnimationFrame(tick);
    };
    const finishIntro = (seconds: number) => {
      cancelAnimationFrame(raf);
      finishAnim = animate(introProgress, 1, { duration: seconds, ease: "easeOut" });
    };

    // The zoom swaps the footage for a cut-out of its last frame (the footage has a solid white
    // background, which would hide the soft shadow behind it), so that picture must be ready first.
    let zoomTimer: ReturnType<typeof setTimeout> | undefined;
    let zoomAnim: { stop: () => void } | undefined;
    let unmounted = false;
    const zoomSoon = (waitMs: number, onSettled?: () => void) => {
      zoomTimer = setTimeout(() => {
        const begin = () => {
          if (unmounted) return;
          zoomAnim = animate(zoomTime, 1, {
            duration: ZOOM_S,
            ease: "linear", // eased word by word in HeroFinale
            onComplete: onSettled,
          });
        };
        const ready = cutoutRef.current?.decode?.();
        if (ready) ready.then(begin, () => onSettled?.()); // picture failed: keep the plain ending
        else begin();
      }, waitMs);
    };

    // If the visitor scrolls, swipes, clicks or uses the keyboard first, never hijack their scroll.
    let userInteracted = false;
    const markInteracted = () => {
      userInteracted = true;
      clearTimeout(autoScrollTimer);
    };
    const interactionEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    interactionEvents.forEach((ev) =>
      window.addEventListener(ev, markInteracted, { passive: true })
    );

    const autoScrollToNext = () => {
      if (userInteracted || window.scrollY > 10) return;
      const next = sectionRef.current?.nextElementSibling as HTMLElement | null;
      if (!next) return;
      const lenis = getLenis();
      // One smooth glide, eased from where the page is now to the top of About. The end point
      // is re-read from the page layout every frame (it can move on phones as the address bar
      // shrinks), and every frame sets an absolute position: it never adds to its own earlier
      // moves, so a browser that applies scroll writes late can't make it run away down the page.
      const pageTop = (el: HTMLElement) => {
        let y = 0;
        for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
        return y;
      };
      const from = window.scrollY;
      const startedAt = performance.now();
      // tells the reload-to-top guard (in the page layout) that this scroll is intended
      (window as Window & { __heroGlide?: boolean }).__heroGlide = true;
      const glide = (now: number) => {
        if (userInteracted) return; // the visitor took over
        const t = Math.min(1, (now - startedAt) / (AUTO_SCROLL_DURATION_S * 1000));
        const to = pageTop(next) - NAV_HEIGHT;
        const top = from + (to - from) * easeInOutCubic(t);
        if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo(0, top);
        if (t < 1) autoScrollRaf = requestAnimationFrame(glide);
      };
      autoScrollRaf = requestAnimationFrame(glide);
    };

    // Fallback (video blocked, e.g. iPhone Low Power Mode, or too slow): the final pose still
    // falls in from the top, so the opening never just "appears".
    let gaveUp = false;
    const showStatic = () => {
      if (gaveUp) return;
      gaveUp = true;
      setPhase("static");
      const dropEl = dropRef.current;
      if (!started && dropEl && typeof dropEl.animate === "function") {
        started = true;
        dropAnim = dropEl.animate([{ translate: "0 -105%" }, { translate: "0 0" }], {
          duration: DROP_MS,
          easing: DROP_EASE,
          fill: "forwards",
        });
      }
      finishIntro(1.6);
      zoomSoon(1600 + ZOOM_AFTER_MS);
    };

    const start = () => {
      if (started) return;
      started = true;

      const startRotationSoon = () => {
        rotateTimer = setTimeout(() => {
          rotating = true;
          video.muted = true;
          video.playbackRate = PLAYBACK_RATE;
          video.play().catch(showStatic); // e.g. iOS low-power mode blocks autoplay
        }, ROTATE_AFTER_MS);
      };

      // The drop runs as a Web Animation (not a CSS transition) so we know when it *actually*
      // starts — on a busy page a transition can stall — and time the rotation from that moment.
      const dropEl = dropRef.current;
      if (dropEl && typeof dropEl.animate === "function") {
        dropAnim = dropEl.animate([{ translate: "0 -105%" }, { translate: "0 0" }], {
          duration: DROP_MS,
          easing: DROP_EASE,
          fill: "forwards",
        });
        dropAnim.ready.then(() => {
          dropStartedAt = performance.now();
          raf = requestAnimationFrame(tick);
          startRotationSoon();
        }, () => {}); // rejects only if cancelled
      } else {
        dropStartedAt = performance.now();
        raf = requestAnimationFrame(tick);
        startRotationSoon();
      }
      setPhase("dropping");
    };

    const onEnded = () => {
      finishIntro(0.12); // video stays paused on its last frame; headline lands with it
      zoomSoon(120 + ZOOM_AFTER_MS, () => {
        if (!userInteracted && !unmounted)
          autoScrollTimer = setTimeout(autoScrollToNext, AUTO_SCROLL_AFTER_MS);
      });
    };

    video.addEventListener("ended", onEnded);
    if (video.readyState >= 3) start();
    else {
      video.addEventListener("canplay", start, { once: true });
      // iPhones don't download a video until it is told to play, so "canplay" would never come.
      // Start it while it's still hidden above the screen, then park it on the first frame.
      video.muted = true;
      const prime = video.play();
      if (prime) {
        prime.then(
          () => {
            if (rotating) return;
            video.pause();
            video.currentTime = 0;
          },
          (err: DOMException) => {
            // NotAllowedError: the phone blocks autoplay (Low Power Mode) → fall back now
            if (err?.name === "NotAllowedError" && !rotating) showStatic();
          }
        );
      }
    }

    const fallbackTimer = setTimeout(() => {
      if (!started) showStatic();
    }, LOAD_TIMEOUT_MS);

    return () => {
      unmounted = true;
      clearTimeout(zoomTimer);
      zoomAnim?.stop();
      zoomTime.set(0);
      clearTimeout(rotateTimer);
      clearTimeout(fallbackTimer);
      dropAnim?.cancel();
      clearTimeout(autoScrollTimer);
      cancelAnimationFrame(autoScrollRaf);
      interactionEvents.forEach((ev) => window.removeEventListener(ev, markInteracted));
      cancelAnimationFrame(raf);
      finishAnim?.stop();
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("canplay", start);
    };
  }, [introProgress, zoomTime]);

  // Draws the closing zoom, plus the parallax: the gimbal drifts a little with the mouse and lags
  // behind the page on scroll, while the big words drift the other way.
  useEffect(() => {
    const section = sectionRef.current;
    const gimbal = gimbalRef.current;
    if (!section || !gimbal) return;

    const draw = (cx: number, cy: number, sy: number) => {
      const time = zoomTime.get();
      const pose = finaleRef.current?.paint(time, cx, cy);
      const zooming = !!pose && pose.amount > 0;
      const x = cx * -18 + (pose?.x ?? 0);
      const y = cy * -12 + sy * 0.18;
      gimbal.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(
        pose?.rotate ?? 0
      ).toFixed(3)}deg) scale(${(pose?.scale ?? 1).toFixed(4)})`;
      // cut-out fades in over the identical footage frame, then the footage leaves
      const swap = zooming ? Math.min(1, time / 0.08) : 0;
      if (cutoutRef.current) cutoutRef.current.style.opacity = `${swap}`;
      if (footageRef.current) footageRef.current.style.visibility = swap === 1 ? "hidden" : "";
      if (headlineRef.current) headlineRef.current.style.opacity = zooming ? "0" : "";
      if (shadowRef.current) {
        const a = pose?.amount ?? 0;
        shadowRef.current.style.opacity = (a * 0.36).toFixed(3);
        shadowRef.current.style.transform = `translate(${(a * 4.6).toFixed(2)}%, ${(a * 2.6).toFixed(2)}%)`;
      }
    };

    // a new size, or the web font arriving, moves the words: measure them again
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const remeasure = () => {
      finaleRef.current?.invalidate();
      if (reducedMotion) draw(0, 0, 0);
    };
    const sizeWatch = new ResizeObserver(remeasure);
    sizeWatch.observe(section);
    document.fonts?.ready.then(remeasure);
    if (reducedMotion) return () => sizeWatch.disconnect();

    let mx = 0,
      my = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const onMove = (e: MouseEvent) => {
      const r = section.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
    };
    if (finePointer) {
      section.addEventListener("mousemove", onMove);
      section.addEventListener("mouseleave", onLeave);
    }

    const loop = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      const sy = Math.min(window.scrollY, window.innerHeight);
      draw(cx, cy, sy);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      sizeWatch.disconnect();
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, [zoomTime]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={cn(
        "font-display",
        "relative w-full overflow-hidden bg-white text-black",
        // arriving at /#home lands at the very top, not 52px down under the sticky header
        "scroll-mt-[52px]",
        "flex min-h-[calc(100svh-52px)] flex-col",
        "md:block md:h-[calc(100svh-52px)] md:min-h-[560px]"
      )}
    >
      {/* Headline */}
      <div
        ref={headlineRef}
        className="relative z-[3] px-[22px] pt-[3vh] pb-[5vh] md:absolute md:left-[4.5vw] md:top-[46%] md:-translate-y-1/2 md:p-0"
      >
        <HeroHeadline
          progress={introProgress}
          lead={t("headlineLead")}
          strong={t("headlineStrong")}
          soft={t("headlineSoft")}
        />
      </div>

      {/* The same words, growing to fill the screen once the rotation is over */}
      <HeroFinale
        ref={finaleRef}
        sectionRef={sectionRef}
        gimbalRef={gimbalRef}
        lead={t("headlineLead")}
        strong={t("headlineStrong")}
        soft={t("headlineSoft")}
      />

      {/* Gimbal — positioned to match the design (starts at 53.5% of the width) */}
      <div
        ref={gimbalRef}
        aria-hidden="true"
        style={{ transformOrigin: `${GIMBAL_PIVOT_X * 100}% 0` }}
        className={cn(
          "relative z-[2] mx-auto aspect-[808/1200] h-[62svh] will-change-transform",
          // phones: hangs from the top edge like on desktop, so it drops in from above the screen
          "order-first -mt-[14px] md:order-none md:mt-0",
          // bleeds past the top so the parallax never reveals the cropped hand
          "md:absolute md:left-[53.5%] md:-top-[14px] md:mx-0 md:h-[calc(100%+14px)]"
        )}
      >
        <div
          ref={dropRef}
          className={cn(
            "absolute inset-0 motion-reduce:translate-y-0",
            // waits above the frame until the drop animation takes over
            phase === "pending" ? "-translate-y-[105%]" : "translate-y-0"
          )}
        >
          {/* soft shadow on the "wall" behind, and the cut-out: both only for the closing zoom */}
          <Image
            ref={shadowRef}
            src="/hero/gimbal-shadow.webp"
            alt=""
            fill
            unoptimized
            loading="eager"
            className="object-contain object-top opacity-0"
          />
          <div ref={footageRef} className="absolute inset-0">
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              poster="/hero/gimbal-start.webp"
              className={cn(
                "absolute inset-0 h-full w-full object-contain object-top mix-blend-multiply",
                "motion-reduce:hidden",
                phase === "static" && "hidden"
              )}
            >
              <source src="/hero/gimbal.webm" type="video/webm" />
              <source src="/hero/gimbal.mp4" type="video/mp4" />
            </video>
            {/* Final pose as a still: only for reduced motion or when the video can't play */}
            <Image
              src="/hero/gimbal-end.webp"
              alt=""
              fill
              loading="eager" // small; must be ready if the fallback drop runs
              sizes="(min-width: 768px) 45vw, 70vw"
              className={cn(
                "object-contain object-top mix-blend-multiply",
                "motion-reduce:block",
                phase === "static" ? "block" : "hidden"
              )}
            />
          </div>
          <Image
            ref={cutoutRef}
            src="/hero/gimbal-cutout.webp"
            alt=""
            fill
            unoptimized
            loading="eager"
            className="object-contain object-top opacity-0"
          />
        </div>
      </div>
    </section>
  );
}

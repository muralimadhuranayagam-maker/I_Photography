"use client";

import React, { useImperativeHandle, useRef } from "react";
import { cubicBezier } from "motion/react";

/* ---- The zoom after the rotation: gimbal shrinks away, headline comes forward (tweak here) ---- */
export const ZOOM_S = 1.9; // how long the whole move takes
const EASE = cubicBezier(0.6, 0, 0.1, 1); // slow start, quick middle, long soft landing
const DIP_EM = { wide: 0.34, phone: 0.5 }; // how far the camera reaches down under the second line
const UNDER_EM = 0.4; // how far it slides in under the end of the first line
const GIMBAL_SCALE = [0.5, 0.85] as const; // smallest / largest final size (1 = size during the rotation)
const SWING_DEG = 2.2; // the gimbal sways a little from the hand while it moves back
const DEPTH_PX = 10; // how far the big words drift against the mouse

/** Where things sit inside the 808 × 1200 gimbal picture, as fractions of its size. */
export const GIMBAL_PIVOT_X = 0.51; // the hand, at the top edge
const CAMERA_LEFT = 0.074;
const CAMERA_RIGHT = 0.745;
const CAMERA_BOTTOM = 0.925;

export interface GimbalPose {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  /** 0 → 1, eased: how far the move has come */
  amount: number;
}

export interface HeroFinaleHandle {
  /** Something changed size: measure again before the next paint. */
  invalidate: () => void;
  /** Draws the words for a point in the move (0 → 1) and says where the gimbal belongs. */
  paint: (time: number, mouseX: number, mouseY: number) => GimbalPose;
}

interface HeroFinaleProps {
  ref?: React.Ref<HeroFinaleHandle>;
  sectionRef: React.RefObject<HTMLElement | null>;
  gimbalRef: React.RefObject<HTMLElement | null>;
  lead: string;
  strong: string;
  soft: string;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const REST: GimbalPose = { x: 0, y: 0, scale: 1, rotate: 0, amount: 0 };

/**
 * The closing layout of the opening: a small lead line, then EXTRA / ordinary across the screen.
 * Every word starts exactly on top of the normal headline (HeroHeadline's `data-hero-from`), which
 * has the same lines and indents, and all of them grow together as one block: a plain zoom that
 * carries the words over the camera while it moves back and slides underneath them. The words are
 * always the top layer; a hair-thin white edge keeps them readable on the dark camera. Words are laid out at full size and scaled *down* at the start, so
 * they stay sharp. Decorative copy: the real <h1> stays in the page for screen readers.
 */
export function HeroFinale({ ref, sectionRef, gimbalRef, lead, strong, soft }: HeroFinaleProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const measured = useRef<{
    moves: { el: HTMLElement; dx: number; dy: number; scale: number }[];
    gimbal: { x: number; scale: number };
  } | null>(null);

  useImperativeHandle(ref, () => {
    const measure = () => {
      const root = rootRef.current;
      const section = sectionRef.current;
      const gimbal = gimbalRef.current;
      if (!root || !section || !gimbal) return null;
      const from = Array.from(section.querySelectorAll<HTMLElement>("[data-hero-from]"));
      const to = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-to]"));
      if (!from.length || from.length !== to.length) return null; // the headline is still typing

      root.style.transform = "none";
      to.forEach((el) => (el.parentElement!.style.transform = "none"));
      const box = section.getBoundingClientRect();
      const toRects = to.map((el) => el.getBoundingClientRect());

      const moves = to.map((inner, i) => {
        const el = inner.parentElement!;
        const a = from[i].getBoundingClientRect();
        const b = toRects[i];
        const outer = el.getBoundingClientRect();
        el.style.transformOrigin = `${b.left - outer.left}px ${b.top - outer.top}px`;
        return { el, dx: a.left - b.left, dy: a.top - b.top, scale: a.height / b.height };
      });

      // The gimbal keeps hanging from the top edge, under the words. Its size is chosen so the camera
      // reaches down under the second line, and it slides in under the end of the first one.
      const strongBox = toRects[toRects.length - 2];
      const softBox = toRects[toRects.length - 1];
      const em = parseFloat(getComputedStyle(to[to.length - 1]).fontSize);
      const w = gimbal.offsetWidth;
      const h = gimbal.offsetHeight;
      const softTop = softBox.top - box.top + softBox.height * 0.75 - em * 0.55; // top of "o"
      const scale = clamp(
        (softTop + em * (box.width < 768 ? DIP_EM.phone : DIP_EM.wide) - gimbal.offsetTop) / (h * CAMERA_BOTTOM),
        GIMBAL_SCALE[0],
        GIMBAL_SCALE[1]
      );
      const wanted = strongBox.right - box.left - em * UNDER_EM + (GIMBAL_PIVOT_X - CAMERA_LEFT) * w * scale;
      const furthest = box.width - 4 - (CAMERA_RIGHT - GIMBAL_PIVOT_X) * w * scale;
      const x = Math.min(wanted, furthest) - (gimbal.offsetLeft + GIMBAL_PIVOT_X * w);

      return { moves, gimbal: { x, scale } };
    };

    return {
      invalidate: () => {
        measured.current = null;
      },
      paint: (time, mouseX, mouseY) => {
        const root = rootRef.current;
        if (!root || time <= 0) {
          if (root) root.style.visibility = "hidden";
          return REST;
        }
        measured.current ??= measure();
        const m = measured.current;
        if (!m) return REST;

        const amount = EASE(clamp(time, 0, 1));
        const left = 1 - amount;
        m.moves.forEach(({ el, dx, dy, scale }) => {
          el.style.transform =
            left <= 0
              ? "none"
              : `translate(${(dx * left).toFixed(2)}px, ${(dy * left).toFixed(2)}px) scale(${(
                  1 -
                  (1 - scale) * left
                ).toFixed(4)})`;
        });
        root.style.visibility = "visible";
        root.style.transform = `translate3d(${(mouseX * DEPTH_PX * amount).toFixed(2)}px, ${(
          mouseY * DEPTH_PX * 0.6 * amount
        ).toFixed(2)}px, 0)`;

        return {
          x: m.gimbal.x * amount,
          y: 0,
          scale: 1 - (1 - m.gimbal.scale) * amount,
          rotate: SWING_DEG * Math.sin(time * Math.PI * 2) * Math.pow(1 - time, 0.8),
          amount,
        };
      },
    };
  }, [sectionRef, gimbalRef]);

  const words = lead.split(/\s+/).filter(Boolean);
  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none invisible absolute inset-0 z-[3] select-none [-webkit-text-stroke:0.02em_#fff] [paint-order:stroke_fill]"
    >
      <div className="absolute left-[22px] top-[23svh] md:left-[4.5vw] md:top-1/2 md:-translate-y-1/2">
        {/* phones: two short lines, so they fit beside the gimbal's arm */}
        <span className="block max-w-[50vw] text-[clamp(26px,7.6vw,40px)] font-medium leading-[1.1] tracking-[-0.01em] md:max-w-none md:text-[clamp(28px,4.4vw,8svh)]">
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span className="inline-block will-change-transform">
                <span data-hero-to="">{w}</span>
              </span>
              {i < words.length - 1 && " "}
            </React.Fragment>
          ))}
        </span>
        <span className="block whitespace-nowrap text-[20.5vw] leading-none tracking-[-0.02em] md:text-[min(17.5vw,31svh)] md:leading-[0.95]">
          <span className="block w-max font-medium text-black will-change-transform">
            <span data-hero-to="">{strong}</span>
          </span>
          <span className="ml-[0.24em] block w-max font-normal text-[#6b6b6b] will-change-transform md:ml-[0.8em]">
            <span data-hero-to="">{soft}</span>
          </span>
        </span>
      </div>
    </div>
  );
}

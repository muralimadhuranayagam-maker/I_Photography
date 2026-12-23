"use client";

import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import { useField } from "@payloadcms/ui";
import type { SelectFieldClientComponent } from "payload";
import { ABOUT_STRIP_PHOTOS } from "@/lib/about-strip";
import { DEFAULT_STRIP_CURVE, STRIP_CURVES, type StripCurve } from "@/lib/strip-curves";

const PREVIEW_PHOTOS = ABOUT_STRIP_PHOTOS.slice(0, 8).map(
  (p) => getImageProps({ src: p.image.url, alt: "", width: 128, height: 160 }).props.src
);
const SPEED = 16; // px per second
const SLICE = 2; // px; each photo is drawn in thin upright slices to follow the curve

/** A small moving copy of the website's photo strip, drawn with the same bend. */
function CurvePreview({ bend }: { bend: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images = PREVIEW_PHOTOS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    let raf = 0;
    let offset = 0;
    let last = performance.now();

    const draw = (now: number) => {
      offset += still ? 0 : (SPEED * Math.min(50, now - last)) / 1000;
      last = now;
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Same camera as the strip: the edges come up to 30% closer or move away.
      const dist = 1000;
      const zoom = (x: number) => {
        const nx = Math.max(-1.25, Math.min(1.25, x / (W / 2)));
        return dist / (dist - bend * nx * nx * dist * 0.3);
      };
      const cardH = H * 0.6;
      const cardW = cardH * 0.75;
      const step = cardW + 6;
      const total = step * images.length;
      images.forEach((img, i) => {
        const x = ((((i * step - offset) % total) + total) % total) - total / 2;
        const ready = img.complete && img.naturalWidth > 0;
        for (let s = 0; s < cardW; s += SLICE) {
          const w = Math.min(SLICE, cardW - s);
          const x0 = x + s;
          const left = x0 * zoom(x0) + W / 2;
          const right = (x0 + w) * zoom(x0 + w) + W / 2;
          if (right < 0 || left > W) continue;
          const h = cardH * zoom(x0 + w / 2);
          const top = (H - h) / 2;
          if (ready) {
            // the photo is a little wider than the card: trim its sides
            const srcW = Math.min(img.naturalWidth, img.naturalHeight * 0.75);
            const srcX = (img.naturalWidth - srcW) / 2 + (s / cardW) * srcW;
            ctx.drawImage(img, srcX, 0, (w / cardW) * srcW, img.naturalHeight, left, top, right - left + 0.4, h);
          } else {
            ctx.fillStyle = "#3a3a3c";
            ctx.fillRect(left, top, right - left + 0.4, h);
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [bend]);

  return <canvas ref={ref} aria-hidden className="ip-curve-preview" />;
}

/** Scroll design: one card per curve, each with a moving preview. */
export const CurvePicker: SelectFieldClientComponent = ({ path, field, readOnly }) => {
  const { value, setValue, disabled } = useField<StripCurve>({ path });
  const chosen = value ?? DEFAULT_STRIP_CURVE;

  return (
    <fieldset className="field-type ip-curves" disabled={readOnly || disabled}>
      <legend className="field-label">{typeof field.label === "string" ? field.label : "Scroll design"}</legend>
      <p className="field-description">
        Pick one, then press Apply at the top. Your website changes straight away.
      </p>
      <div className="ip-curve-list">
        {STRIP_CURVES.map((curve) => (
          <label key={curve.value} className="ip-curve">
            <input
              type="radio"
              name={path}
              value={curve.value}
              checked={chosen === curve.value}
              onChange={() => setValue(curve.value)}
            />
            <CurvePreview bend={curve.bend} />
            <span className="ip-curve-text">
              <strong>{curve.label}</strong>
              <span>{curve.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

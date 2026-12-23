"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import type { PhotoItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useIsPhone } from "@/hooks/useIsPhone";

/**
 * A row of photos on a bent 3D ribbon (WebGL / three.js).
 * - Drifts slowly on its own; page scrolling and dragging push it along.
 * - While it moves fast, the photo edges split into red / blue (RGB shift).
 * - "Change curve" cycles: curved inwards → curved outwards → flat.
 * Phones get the same curved strip with smaller photos. Reduced-motion users and browsers
 * without WebGL get a flat row that can be swiped.
 */

const BENDS = [1, -0.75, 0] as const; // inwards, outwards, flat
const AUTO_SPEED = 38; // px per second
const MAX_SHIFT = 0.018; // strongest RGB split (in texture UV units)

const VERTEX = /* glsl */ `
  uniform float uBend;
  uniform float uHalfView;
  uniform float uDepth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    float nx = clamp(world.x / uHalfView, -1.25, 1.25);
    world.z += uBend * nx * nx * uDepth;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uCover;
  uniform float uShift;
  uniform float uLoaded;
  uniform float uFlipY;
  varying vec2 vUv;
  void main() {
    vec2 uv = (vUv - 0.5) * uCover + 0.5;
    uv.y = mix(uv.y, 1.0 - uv.y, uFlipY); // ImageBitmaps arrive upside down
    float r = texture2D(uTex, uv + vec2(uShift, 0.0)).r;
    float g = texture2D(uTex, uv).g;
    float b = texture2D(uTex, uv - vec2(uShift, 0.0)).b;
    vec3 photo = vec3(r, g, b);
    gl_FragColor = vec4(mix(vec3(0.925), photo, uLoaded), 1.0);
  }
`;

/** Largest photo height we decode to (px); the strip never shows photos taller than this. */
const MAX_TEXTURE_H = 900;

/**
 * Load a photo as a texture without blocking the page:
 * the image is downloaded and decoded *off the main thread* (createImageBitmap),
 * already shrunk to MAX_TEXTURE_H. Falls back to a normal image load where that
 * isn't supported. `flip` tells the shader whether to turn the image upright.
 */
async function loadPhotoTexture(url: string): Promise<{ tex: THREE.Texture; flip: number }> {
  if (typeof createImageBitmap === "function") {
    try {
      const res = await fetch(url, { mode: "cors", credentials: "omit" });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const bitmap = await createImageBitmap(blob, {
        resizeHeight: MAX_TEXTURE_H,
        resizeQuality: "high",
      });
      const tex = new THREE.Texture(bitmap);
      tex.flipY = false;
      tex.needsUpdate = true;
      return { tex, flip: 1 };
    } catch {
      // fall through to the plain loader
    }
  }
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");
  return { tex: await loader.loadAsync(url), flip: 0 };
}

/** Run `fn` when the browser is idle (so uploads never land in the middle of an animation). */
function whenIdle(fn: () => void) {
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  if (ric) ric(fn, { timeout: 1500 });
  else setTimeout(fn, 60);
}

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

type Mode = "webgl" | "flat" | null;

export function CurvedStrip({
  photos,
  onOpen,
  switchLabel,
  dragHint,
  fill = false,
  cardScale = 0.6,
  dark = false,
  controlsStyle,
}: {
  photos: PhotoItem[];
  /** Called with the photo's index in `photos` when a photo is clicked (never on phones). */
  onOpen: (index: number) => void;
  switchLabel: string;
  dragHint: string;
  /** Fill the parent's height (used inside the pinned About screen) instead of a fixed height. */
  fill?: boolean;
  /** Photo height as a share of the strip's height. */
  cardScale?: number;
  /** Light text for the hint, on dark backgrounds. */
  dark?: boolean;
  /** Where to put the "Change curve" controls (absolute, relative to the strip). */
  controlsStyle?: React.CSSProperties;
}) {
  const [mode, setMode] = useState<Mode>(null);
  const bendIndex = useRef(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  // On phones the photos are for looking and swiping only: a tap must not open one,
  // it happened by accident while scrolling the page.
  const isPhone = useIsPhone();
  const onOpenRef = useRef<((index: number) => void) | null>(null);
  useEffect(() => {
    onOpenRef.current = isPhone ? null : onOpen;
  }, [onOpen, isPhone]);

  // Decide once on the client which version to show.
  useEffect(() => {
    // Phones get the curved strip too (sized down in layout()); only reduced motion and
    // browsers without WebGL fall back to the flat row.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- needs the browser to decide
    setMode(reduce || !supportsWebGL() ? "flat" : "webgl");
  }, []);

  const urls = photos.map((p) => p.image.url).join("|");

  // Flat strip (phones): glides on its own and, like the desktop strip, is pushed sideways
  // while the page scrolls (down → forwards, up → back). It only pauses while the visitor
  // swipes the photos sideways themselves; a vertical page scroll that starts on the photos
  // must not stop it. Loops seamlessly (the photos are listed twice).
  const flatRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mode !== "flat") return;
    const el = flatRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let velocity = 0; // extra px/s from page scrolling
    let pausedUntil = 0;
    let swiping = false; // finger is moving the strip sideways
    let touch: { x: number; y: number; decided: boolean } | null = null;

    let lastY = window.scrollY;
    const onPageScroll = () => {
      const y = window.scrollY;
      velocity += (y - lastY) * 3;
      velocity = Math.max(-2400, Math.min(2400, velocity));
      lastY = y;
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      touch = { x: t.clientX, y: t.clientY, decided: false };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touch || touch.decided) return;
      const t = e.touches[0];
      const dx = Math.abs(t.clientX - touch.x);
      const dy = Math.abs(t.clientY - touch.y);
      if (dx < 8 && dy < 8) return;
      touch.decided = true;
      if (dx > dy) {
        swiping = true;
        velocity = 0;
      }
    };
    const onTouchEnd = () => {
      if (swiping) {
        pausedUntil = performance.now() + 1800; // let the swipe's own momentum settle
      }
      swiping = false;
      touch = null;
    };
    // mouse drag / trackpad on the strip (larger touch screens, testing)
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pausedUntil = performance.now() + 1800;
    };

    const step = (t: number) => {
      const dt = last ? Math.min(t - last, 64) / 1000 : 0.016;
      last = t;
      const half = el.scrollWidth / 2;
      if (swiping || t < pausedUntil) {
        pos = el.scrollLeft; // follow the visitor's own swipe
        velocity = 0;
      } else if (half > 0) {
        pos += (AUTO_SPEED * 0.7 + velocity) * dt;
        if (pos >= half) pos -= half;
        if (pos < 0) pos += half;
        el.scrollLeft = pos;
      }
      velocity *= Math.pow(0.04, dt); // ease the scroll push back to the base glide
      raf = requestAnimationFrame(step);
    };

    window.addEventListener("scroll", onPageScroll, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("wheel", onWheel, { passive: true });
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onPageScroll);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
    };
  }, [mode, urls]);

  useEffect(() => {
    if (mode !== "webgl") return;
    const wrap = wrapRef.current;
    if (!wrap || photos.length === 0) return;

    /* ---------- scene ---------- */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.className = "block h-full w-full touch-pan-y";
    canvas.style.cursor = "grab";
    wrap.prepend(canvas);

    const scene = new THREE.Scene();
    const FOV = 32;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 5000);

    let disposed = false;

    const uniforms = {
      uBend: { value: BENDS[bendIndex.current] as number },
      uHalfView: { value: 600 },
      uDepth: { value: 150 },
      uShift: { value: 0 },
    };

    // Repeat the photo list until the ribbon is comfortably wider than the screen.
    const base = photos.map((p, i) => ({ photo: p, index: i }));
    let items = [...base];
    while (items.length < 12) items = items.concat(base);

    const geometry = new THREE.PlaneGeometry(1, 1, 40, 1);
    const textures: THREE.Texture[] = [];
    const cards = items.map(({ photo, index }) => {
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: {
          uBend: uniforms.uBend,
          uHalfView: uniforms.uHalfView,
          uDepth: uniforms.uDepth,
          uShift: uniforms.uShift,
          uTex: { value: null as THREE.Texture | null },
          uCover: { value: new THREE.Vector2(1, 1) },
          uLoaded: { value: 0 },
          uFlipY: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      const card = { mesh, material, index, imgAspect: 0.75 };
      loadPhotoTexture(photo.image.url)
        .then(({ tex, flip }) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          textures.push(tex);
          const img = tex.image as { width: number; height: number };
          card.imgAspect = img.width / img.height;
          material.uniforms.uTex.value = tex;
          material.uniforms.uFlipY.value = flip;
          updateCover(card);
          // Send it to the graphics card now, while idle — not on the first frame
          // the strip is drawn (that used to stall the auto-scroll into About).
          whenIdle(() => {
            if (!disposed) renderer.initTexture(tex);
          });
          // fade the photo in
          const start = performance.now();
          const fade = () => {
            const k = Math.min(1, (performance.now() - start) / 500);
            material.uniforms.uLoaded.value = k;
            if (k < 1 && !disposed) requestAnimationFrame(fade);
          };
          fade();
        })
        .catch(() => {
          /* leave the grey placeholder */
        });
      return card;
    });

    /* ---------- layout ---------- */
    let W = 0;
    let H = 0;
    let cardW = 240;
    let cardH = 320;
    let gap = 18;
    let dist = 1000;

    function updateCover(card: (typeof cards)[number]) {
      const planeAspect = cardW / cardH;
      const c = card.material.uniforms.uCover.value as THREE.Vector2;
      // like CSS object-fit: cover
      if (card.imgAspect > planeAspect) c.set(planeAspect / card.imgAspect, 1);
      else c.set(1, card.imgAspect / planeAspect);
    }

    function layout() {
      W = wrap!.clientWidth;
      H = wrap!.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      // 1 world unit = 1 css pixel at z = 0
      dist = H / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      camera.position.set(0, 0, dist);
      camera.updateProjectionMatrix();
      // Curve depth: never closer to the camera than 30% of its distance,
      // so photos at the screen edges grow at most ~1.45×.
      const depth = Math.min(380, W * 0.26, dist * 0.3);
      uniforms.uHalfView.value = W / 2;
      uniforms.uDepth.value = depth;
      // In `fill` mode the enlarged edge photos must still fit the strip's height.
      const edgeGrow = fill ? dist / (dist - depth) : 1;
      cardH = Math.round((H * cardScale) / edgeGrow);
      cardW = Math.round(cardH * 0.75);
      // Phones: the strip is tall but narrow; keep 2–3 photos in view instead of one huge one.
      if (W < 768 && cardW > W * 0.42) {
        cardW = Math.round(W * 0.42);
        cardH = Math.round(cardW / 0.75);
      }
      gap = Math.max(W < 768 ? 10 : 14, Math.round(cardW * 0.07));
      cards.forEach((c) => {
        c.mesh.scale.set(cardW, cardH, 1);
        updateCover(c);
      });
    }
    layout();
    // Compile the shader up front instead of on the first visible frame.
    whenIdle(() => {
      if (!disposed) renderer.compile(scene, camera);
    });
    const ro = new ResizeObserver(layout);
    ro.observe(wrap);

    /* ---------- motion ---------- */
    let offset = 0;
    let velocity = 0; // extra px/s from scroll and drag
    let dragging = false;
    let dragMoved = 0;
    let lastX = 0;
    let lastMoveT = 0;
    let dragVel = 0;

    const onScroll = (() => {
      let lastY = window.scrollY;
      return () => {
        const y = window.scrollY;
        velocity += (y - lastY) * 9;
        lastY = y;
      };
    })();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onDown = (e: PointerEvent) => {
      dragging = true;
      dragMoved = 0;
      lastX = e.clientX;
      lastMoveT = performance.now();
      dragVel = 0;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      offset += dx;
      dragMoved += Math.abs(dx);
      dragVel = (dx / Math.max(1, now - lastMoveT)) * 1000;
      lastX = e.clientX;
      lastMoveT = now;
    };
    const endDrag = () => {
      if (!dragging) return false;
      dragging = false;
      canvas.style.cursor = "grab";
      velocity += dragVel * 0.9;
      return true;
    };
    // The browser took the touch over to scroll the page: not a tap, so never open a photo.
    const onCancel = () => {
      endDrag();
    };
    const onUp = (e: PointerEvent) => {
      if (endDrag() && dragMoved < 6) openAt(e.clientX - canvas.getBoundingClientRect().left);
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);

    // Screen x of a point on the ribbon, after the bend and perspective.
    const project = (x: number) => {
      const nx = Math.max(-1.25, Math.min(1.25, x / (W / 2)));
      const z = uniforms.uBend.value * nx * nx * uniforms.uDepth.value;
      return (x * dist) / (dist - z) + W / 2;
    };
    function openAt(px: number) {
      for (const c of cards) {
        const x = c.mesh.position.x;
        if (px >= project(x - cardW / 2) && px <= project(x + cardW / 2)) {
          onOpenRef.current?.(c.index);
          return;
        }
      }
    }

    /* ---------- render loop (only while on screen) ---------- */
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let bendTarget = uniforms.uBend.value;
    const setBend = (e: Event) => {
      bendTarget = (e as CustomEvent<number>).detail;
    };
    wrap.addEventListener("strip:bend", setBend);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragging) offset -= (AUTO_SPEED + velocity) * dt;
      velocity *= Math.pow(0.04, dt); // ease the extra speed back to zero
      const speed = dragging ? Math.abs(dragVel) : Math.abs(velocity);
      const shiftTarget = Math.min(MAX_SHIFT, speed * 0.000012);
      uniforms.uShift.value += (shiftTarget - uniforms.uShift.value) * Math.min(1, dt * 8);
      uniforms.uBend.value += (bendTarget - uniforms.uBend.value) * Math.min(1, dt * 3.5);
      if (dragging) dragVel *= Math.pow(0.02, dt);

      const step = cardW + gap;
      const total = step * cards.length;
      cards.forEach((c, i) => {
        let x = (((i * step + offset) % total) + total) % total;
        x -= total / 2;
        c.mesh.position.x = x;
      });
      renderer.render(scene, camera);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      wrap.removeEventListener("strip:bend", setBend);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      cards.forEach((c) => c.material.dispose());
      geometry.dispose();
      disposed = true;
      textures.forEach((t) => {
        t.dispose();
        (t.image as ImageBitmap | undefined)?.close?.();
      });
      renderer.dispose();
      canvas.remove();
    };
    // `urls` stands in for `photos`: rebuild only when the actual images change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, urls]);

  const cycleBend = () => {
    bendIndex.current = (bendIndex.current + 1) % BENDS.length;
    wrapRef.current?.dispatchEvent(
      new CustomEvent("strip:bend", { detail: BENDS[bendIndex.current] })
    );
  };

  if (mode === "flat") {
    return (
      <div
        ref={flatRef}
        className={cn(
          "flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          fill && "h-full items-center"
        )}
      >
        {/* Listed twice so the glide can loop without a jump */}
        {[...photos, ...photos].map((p, i) => {
          const isCopy = i >= photos.length;
          const className = cn(
            "relative aspect-[4/5] shrink-0 overflow-hidden bg-[#ececec]",
            fill ? "w-[40vw] max-w-[260px]" : "w-[42vw] max-w-[240px]"
          );
          const image = (
            <Image src={p.image.url} alt={p.image.alt} fill sizes="45vw" className="object-cover" />
          );
          return isPhone ? (
            <div key={`${p.id}-${i}`} aria-hidden={isCopy || undefined} className={className}>
              {image}
            </div>
          ) : (
            <button
              key={`${p.id}-${i}`}
              type="button"
              onClick={() => onOpen(i % photos.length)}
              tabIndex={isCopy ? -1 : undefined}
              aria-hidden={isCopy || undefined}
              className={cn(className, "cursor-pointer")}
              aria-label={p.title || p.image.alt}
            >
              {image}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("relative", fill && "h-full")}>
      <div
        ref={wrapRef}
        className={cn("relative w-full select-none", fill ? "h-full" : "h-[460px] lg:h-[540px]")}
        role="region"
        aria-roledescription="carousel"
        aria-label={dragHint}
      >
        {/* The canvas is inserted here. Screen readers get a plain list. */}
        <ul className="sr-only">
          {photos.map((p, i) => (
            <li key={p.id}>
              {isPhone ? (
                p.title || p.image.alt
              ) : (
                <button type="button" onClick={() => onOpen(i)}>
                  {p.title || p.image.alt}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={cn(
          "flex items-center justify-center gap-5",
          controlsStyle ? "absolute inset-x-0" : fill ? "absolute inset-x-0 -top-12" : "mt-2"
        )}
        style={controlsStyle}
      >
        <button
          type="button"
          onClick={cycleBend}
          className={cn(
            "cursor-pointer rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-80",
            dark ? "bg-white text-[#0a0a0a]" : "bg-[#0a0a0a] text-white"
          )}
        >
          {switchLabel}
        </button>
      </div>
    </div>
  );
}

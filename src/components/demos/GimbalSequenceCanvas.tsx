"use client";

import React, { useEffect, useRef, useState } from "react";

interface GimbalSequenceCanvasProps {
  frames: string[];
  scrollProgress: number;
  transparentStage?: boolean;
}

export function GimbalSequenceCanvas({
  frames,
  scrollProgress,
  transparentStage = false,
}: GimbalSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetProgressRef = useRef(scrollProgress);
  const currentProgressRef = useRef(scrollProgress);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetProgressRef.current = prefersReduced
      ? 1
      : Math.max(0, Math.min(1, scrollProgress));
  }, [scrollProgress]);

  useEffect(() => {
    let cancelled = false;
    const loaded: HTMLImageElement[] = new Array(frames.length);

    frames.forEach((src, index) => {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        if (cancelled) return;
        loaded[index] = img;
        imagesRef.current = loaded;
        setLoadedCount((c) => c + 1);
      };
    });

    return () => {
      cancelled = true;
    };
  }, [frames]);

  useEffect(() => {
    let rafId = 0;

    const drawContained = (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      width: number,
      height: number,
      alpha: number,
      scaleBoost: number
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;
      let drawW = width;
      let drawH = height;
      if (canvasRatio > imgRatio) {
        drawH = height * scaleBoost;
        drawW = drawH * imgRatio;
      } else {
        drawW = width * scaleBoost;
        drawH = drawW / imgRatio;
      }
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const renderFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const next = current + (target - current) * 0.14;
      currentProgressRef.current =
        Math.abs(target - next) < 0.0005 ? target : next;

      const validImages = imagesRef.current.filter(Boolean);
      if (validImages.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(1, Math.floor(rect.width * dpr));
        const height = Math.max(1, Math.floor(rect.height * dpr));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        ctx.clearRect(0, 0, width, height);

        const lockT = Math.min(1, currentProgressRef.current / 0.72);
        const maxIdx = validImages.length - 1;
        const subtlePush = 0.94 + lockT * 0.1;

        if (validImages.length >= 16) {
          const idx = Math.min(maxIdx, Math.max(0, Math.round(lockT * maxIdx)));
          const img = validImages[idx];
          if (img) drawContained(ctx, img, width, height, 1, subtlePush);
        } else {
          const exactPos = lockT * maxIdx;
          const idxA = Math.floor(exactPos);
          const idxB = Math.min(maxIdx, idxA + 1);
          const blend = exactPos - idxA;
          const imgA = validImages[idxA];
          const imgB = validImages[idxB];
          if (imgA) drawContained(ctx, imgA, width, height, 1 - blend, subtlePush);
          if (imgB && idxB !== idxA && blend > 0.01) {
            drawContained(ctx, imgB, width, height, blend, subtlePush);
          }
        }

        if (!transparentStage) {
          const grad = ctx.createRadialGradient(
            width / 2,
            height / 2,
            Math.min(width, height) * 0.25,
            width / 2,
            height / 2,
            Math.max(width, height) * 0.58
          );
          grad.addColorStop(0, "rgba(9,9,11,0)");
          grad.addColorStop(1, "rgba(9,9,11,0.92)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [loadedCount, transparentStage]);

  return (
    <div className="relative h-full w-full">
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}

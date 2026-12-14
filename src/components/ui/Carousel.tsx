"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GlassIconButton } from "@/components/ui/GlassIconButton";
import { cn } from "@/lib/utils";

interface CarouselProps {
  children: React.ReactNode;
  prevAriaLabel: string;
  nextAriaLabel: string;
  className?: string;
}

export function Carousel({
  children,
  prevAriaLabel,
  nextAriaLabel,
  className,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className={cn("relative", className)}>
      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={updateScrollState}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollByStep(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollByStep(1);
          }
        }}
        className="flex gap-5 overflow-x-auto pb-6 pt-2 px-[max(22px,4.5vw)] xl:px-[max(22px,calc((100vw-1280px)/2+max(22px,4.5vw)))] scroll-pl-[max(22px,4.5vw)] snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] rounded-2xl"
      >
        {children}
      </div>

      {/* Bottom-right prev/next GlassIconButtons */}
      <div className="container-apple mt-2 flex items-center justify-end gap-2.5">
        <GlassIconButton
          variant="glass-dark"
          size="md"
          aria-label={prevAriaLabel}
          disabled={!canPrev}
          onClick={() => scrollByStep(-1)}
        >
          <ChevronLeft className="h-5 w-5" />
        </GlassIconButton>
        <GlassIconButton
          variant="glass-dark"
          size="md"
          aria-label={nextAriaLabel}
          disabled={!canNext}
          onClick={() => scrollByStep(1)}
        >
          <ChevronRight className="h-5 w-5" />
        </GlassIconButton>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface SegmentedItem {
  id: string;
  label: string;
  count?: number;
}

export function SegmentedControl({
  items,
  value,
  onChange,
  layoutId = "segmented-pill",
  className,
}: {
  items: SegmentedItem[];
  value: string;
  onChange: (id: string) => void;
  layoutId?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label="Portfolio categories"
      className={cn(
        "max-w-full overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      <div className="inline-flex items-center gap-1 rounded-full border border-black/8 bg-white/60 p-1.5 backdrop-blur-xl shadow-xs">
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onChange(item.id)}
              className={cn(
                "relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]",
                active
                  ? "text-[var(--ink)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              )}
            >
              {active && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm border border-black/5"
                />
              )}
              <span className="relative z-10">{item.label}</span>
              {typeof item.count === "number" && (
                <span className="relative z-10 text-[12px] text-[var(--subtle)]">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

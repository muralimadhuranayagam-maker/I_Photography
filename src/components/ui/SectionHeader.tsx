import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  eyebrow: string;
  titlePrimary: string;
  titleMuted: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  titlePrimary,
  titleMuted,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <p className="eyebrow-gold">{eyebrow}</p>
      <h2
        className={cn(
          "headline-section",
          dark ? "text-white" : "text-[var(--ink)]"
        )}
      >
        <strong className="font-semibold">{titlePrimary}</strong>{" "}
        <span className={dark ? "text-white/65" : "text-[var(--muted)]"}>
          {titleMuted}
        </span>
      </h2>
      {description && (
        <p
          className={cn(
            "text-[17px] leading-[1.47]",
            dark ? "text-white/75" : "text-[var(--muted)]",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

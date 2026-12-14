import React from "react";
import { cn } from "@/lib/utils";

export interface MonoHeadingProps {
  /** "02" */
  index: string;
  /** "About us" */
  label: string;
  /** Dark part of the headline */
  title: string;
  /** Light grey continuation of the headline (echoes EXTRA/ordinary in the hero) */
  titleSoft?: string;
  description?: string;
  align?: "left" | "center";
  /** White text for dark sections */
  dark?: boolean;
  className?: string;
}

/** Section heading used across the homepage: "02 — About us" + two-tone headline. */
export function MonoHeading({
  index,
  label,
  title,
  titleSoft,
  description,
  align = "left",
  dark = false,
  className,
}: MonoHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-6",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <p
        className={cn(
          "mono-label",
          align === "center" && "justify-center",
          dark && "!text-white/55"
        )}
      >
        <span>
          {index}
          <span aria-hidden="true" className="mx-2.5 opacity-40">/</span>
          {label}
        </span>
      </p>
      <h2 className={cn("mono-title", dark && "!text-white")}>
        {title}
        {titleSoft && (
          <>
            {" "}
            <span className={cn("mono-title-soft", dark && "!text-white/45")}>
              {titleSoft}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p
          className={cn(
            "text-[16px] leading-[1.7] sm:text-[17px]",
            dark ? "text-white/60" : "text-[#5c5c5c]",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

export function StatTile({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "card-apple flex flex-col justify-center p-6 sm:p-8 text-center",
        className
      )}
    >
      <p className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold leading-none tracking-tight text-[var(--ink)]">
        {value}
      </p>
      <p className="mt-2.5 text-[14px] font-medium text-[var(--muted)]">
        {label}
      </p>
    </div>
  );
}

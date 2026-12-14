"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type GlassButtonVariant =
  | "glass"
  | "glass-dark"
  | "gloss-ink"
  | "gloss-gold"
  | "gloss-whatsapp";

export type GlassButtonSize = "sm" | "md" | "lg";

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  asChild?: boolean;
}

const variantClasses: Record<GlassButtonVariant, string> = {
  glass: "glass-btn-glass",
  "glass-dark": "glass-btn-glass-dark",
  "gloss-ink": "glass-btn-gloss-ink",
  "gloss-gold": "glass-btn-gloss-gold",
  "gloss-whatsapp": "glass-btn-gloss-whatsapp",
};

const sizeClasses: Record<GlassButtonSize, string> = {
  sm: "glass-btn-sm",
  md: "glass-btn-md",
  lg: "glass-btn-lg",
};

export function handleGlassPointerMove(
  e: React.PointerEvent<HTMLElement>
) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  el.style.setProperty("--mx", `${x.toFixed(1)}%`);
  el.style.setProperty("--my", `${y.toFixed(1)}%`);
}

export const GlassButton = React.forwardRef<
  HTMLButtonElement,
  GlassButtonProps
>(function GlassButton(
  {
    variant = "glass",
    size = "md",
    icon,
    iconPosition = "right",
    asChild = false,
    className,
    children,
    onPointerMove,
    type = "button",
    ...props
  },
  ref
) {
  const composedClass = cn(
    "glass-btn",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    handleGlassPointerMove(e);
    onPointerMove?.(e as React.PointerEvent<HTMLButtonElement>);
  };

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{
      className?: string;
      onPointerMove?: React.PointerEventHandler<HTMLElement>;
      children?: React.ReactNode;
    }>;

    return React.cloneElement(child, {
      className: cn(composedClass, child.props.className),
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        handleGlassPointerMove(e);
        child.props.onPointerMove?.(e);
      },
      children: (
        <>
          {icon && iconPosition === "left" && (
            <span className="inline-flex shrink-0">{icon}</span>
          )}
          <span>{child.props.children}</span>
          {icon && iconPosition === "right" && (
            <span className="inline-flex shrink-0">{icon}</span>
          )}
        </>
      ),
    });
  }

  return (
    <button
      ref={ref}
      type={type}
      className={composedClass}
      onPointerMove={handleMove}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span className="inline-flex shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="inline-flex shrink-0">{icon}</span>
      )}
    </button>
  );
});

"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  type GlassButtonVariant,
  type GlassButtonSize,
  handleGlassPointerMove,
} from "./GlassButton";

export interface GlassIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  "aria-label": string;
  asChild?: boolean;
}

const variantClasses: Record<GlassButtonVariant, string> = {
  glass: "glass-btn-glass",
  "glass-dark": "glass-btn-glass-dark",
  "gloss-ink": "glass-btn-gloss-ink",
  "gloss-gold": "glass-btn-gloss-gold",
  "gloss-whatsapp": "glass-btn-gloss-whatsapp",
};

const iconSizeClasses: Record<GlassButtonSize, string> = {
  sm: "glass-icon-sm",
  md: "glass-icon-md",
  lg: "glass-icon-lg",
};

export const GlassIconButton = React.forwardRef<
  HTMLButtonElement,
  GlassIconButtonProps
>(function GlassIconButton(
  {
    variant = "glass",
    size = "md",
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
    iconSizeClasses[size],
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
      "aria-label"?: string;
    }>;

    return React.cloneElement(child, {
      className: cn(composedClass, child.props.className),
      "aria-label": props["aria-label"],
      onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
        handleGlassPointerMove(e);
        child.props.onPointerMove?.(e);
      },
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
      {children}
    </button>
  );
});

import Image from "next/image";
import { cn } from "@/lib/utils";

/** Black-and-white portrait with an offset outline and a small square card on its lower right corner. */
export function FramedPortrait({
  src,
  alt,
  sizes,
  card,
  className,
  cardClassName,
  frameClassName = "frame-offset",
}: {
  src: string;
  alt: string;
  sizes: string;
  /** What fills the square card: a logo or a small photo. */
  card: React.ReactNode;
  className?: string;
  cardClassName?: string;
  /** frame-offset, or frame-offset-responsive (a smaller offset on phones). */
  frameClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className={frameClassName}>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f2f2f2]">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover grayscale" />
        </div>
      </div>
      <div
        className={cn(
          "absolute border-white bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]",
          cardClassName
        )}
      >
        <div className="relative aspect-square overflow-hidden">{card}</div>
      </div>
    </div>
  );
}

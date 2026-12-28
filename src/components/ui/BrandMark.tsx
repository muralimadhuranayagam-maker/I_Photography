import { cn } from "@/lib/utils";

/** The boxed "IR" from the logo on its own, in the text colour around it. Set a width. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block aspect-[191/167] bg-current [mask:url(/brand/iphotographz-ir-mark.png)_center/contain_no-repeat]",
        className
      )}
    />
  );
}

/**
 * The ways the About photo strip can bend. Shared by the website and the admin picker
 * (Settings → Scroll design), so both always show the same shapes.
 * `bend`: 1 brings the edges towards the visitor, negative pushes them away, 0 is straight.
 */
export const STRIP_CURVES = [
  { value: "inwards", label: "Curved inwards", hint: "Photos grow towards the sides", bend: 1 },
  { value: "outwards", label: "Curved outwards", hint: "Photos are biggest in the middle", bend: -0.75 },
  { value: "flat", label: "Straight", hint: "All photos stay the same size", bend: 0 },
] as const;

export type StripCurve = (typeof STRIP_CURVES)[number]["value"];

export const DEFAULT_STRIP_CURVE: StripCurve = "inwards";

export function isStripCurve(value: unknown): value is StripCurve {
  return STRIP_CURVES.some((c) => c.value === value);
}

export function bendOf(curve: StripCurve): number {
  return STRIP_CURVES.find((c) => c.value === curve)!.bend;
}

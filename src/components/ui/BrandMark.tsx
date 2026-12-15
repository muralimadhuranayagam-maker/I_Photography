/** The boxed "IR" mark from the logo, drawn as a vector so it stays sharp at any size. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="currentColor" aria-hidden className={className}>
      <rect x="8" y="8" width="584" height="584" fill="none" stroke="currentColor" strokeWidth="15" />
      <path d="M162 190H266V198Q232 202 232 222V376Q232 396 266 400V408H162V400Q195 396 195 376V222Q195 202 162 198Z" />
      <path
        fillRule="evenodd"
        d="M260 190H368C412 190 437 212 437 243C437 272 415 292 380 299L440 380Q455 399 478 401V408H417L348 310H328V376Q328 396 360 400V408H260V400Q295 396 295 376V222Q295 202 260 198ZM328 205V297H350C385 297 399 275 399 246C399 220 383 205 352 205Z"
      />
    </svg>
  );
}

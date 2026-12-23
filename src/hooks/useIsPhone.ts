import { useSyncExternalStore } from "react";

// Phones, upright or on their side. Tablets and computers are not included.
const PHONE_QUERY = "(max-width: 767px), (pointer: coarse) and (max-height: 500px)";

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/** True on phones. False while the page is rendered on the server. */
export function useIsPhone() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false
  );
}

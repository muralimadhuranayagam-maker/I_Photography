"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useDocumentEvents } from "@payloadcms/ui";

const CHECK_EVERY = 60_000;
const COUNT_URL = "/api/enquiries/count?where[status][equals]=new";

/**
 * Keeps the "new enquiries" count in the menu up to date: on every page change,
 * after a save, when the person comes back to the tab, and once a minute.
 *
 * Payload draws the menu links itself, so the number is handed to admin.css as a
 * CSS variable, which shows it beside "Enquiries" (and on closed menus).
 */
export function NewEnquiries() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const { mostRecentUpdate } = useDocumentEvents();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    const check = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch(COUNT_URL, { credentials: "include", signal: abort.signal });
        if (!res.ok) return;
        const { totalDocs } = (await res.json()) as { totalDocs: number };
        if (!abort.signal.aborted) setCount(totalDocs);
      } catch {
        // offline or leaving the page: keep the last number and try again later
      }
    };
    void check();
    const timer = setInterval(check, CHECK_EVERY);
    document.addEventListener("visibilitychange", check);
    return () => {
      abort.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [pathname, search, mostRecentUpdate]);

  if (count === 0) return null;
  const label = count > 99 ? "99+" : String(count);
  return <style>{`:root { --new-enquiries: "${label}"; --new-enquiries-dot: ""; }`}</style>;
}

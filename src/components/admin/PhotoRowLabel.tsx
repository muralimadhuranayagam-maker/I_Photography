"use client";

import { useEffect, useState } from "react";
import { useRowLabel } from "@payloadcms/ui";

type RowPhoto = { id: string | number; src: string; alt: string };

/** Shows each gallery photo on its row, so the order can be changed by sight. */
export function PhotoRowLabel() {
  const { data, rowNumber } = useRowLabel<{
    image?: string | number | { id: string | number };
    caption?: string;
  }>();
  const image = data?.image;
  const id = typeof image === "object" ? image?.id : image;
  const [photo, setPhoto] = useState<RowPhoto | null>(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    fetch(`/api/media/${id}?depth=0`, { credentials: "include", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((doc) => {
        if (doc) setPhoto({ id, src: doc.thumbnailURL || doc.url, alt: doc.alt || "" });
      })
      .catch(() => {}); // the row still shows its number and caption
    return () => controller.abort();
  }, [id]);

  const current = photo && photo.id === id ? photo : null;
  return (
    <span className="ip-row-label">
      {current ? (
        // eslint-disable-next-line @next/next/no-img-element -- already a small, resized file
        <img src={current.src} alt={current.alt} width={44} height={44} className="ip-thumb" />
      ) : (
        <span className="ip-thumb ip-thumb-empty" />
      )}
      {data?.caption || current?.alt || `Photo ${(rowNumber ?? 0) + 1}`}
    </span>
  );
}

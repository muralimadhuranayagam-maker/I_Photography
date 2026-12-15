import type { CollectionSlug, DefaultServerCellComponentProps } from "payload";

/** Small photo in a list row, for any field that points at the photo library. */
export async function PhotoCell({ cellData, payload }: DefaultServerCellComponentProps) {
  const id = cellData && typeof cellData === "object" ? cellData.id : cellData;
  const photo = id
    ? await payload.findByID({ collection: "media", id, depth: 0, disableErrors: true })
    : null;
  const src = photo?.thumbnailURL || photo?.url;
  if (!src) return <span className="ip-muted">No photo</span>;
  // eslint-disable-next-line @next/next/no-img-element -- already a small, resized file
  return <img src={src} alt={photo?.alt ?? ""} width={52} height={52} loading="lazy" className="ip-thumb" />;
}

/** The name of a linked item, such as an album's category. */
export async function LinkedNameCell({ cellData, field, i18n, payload }: DefaultServerCellComponentProps) {
  const id = cellData && typeof cellData === "object" ? cellData.id : cellData;
  if (!id || !("relationTo" in field)) return <span className="ip-muted">None</span>;
  const collection = field.relationTo as CollectionSlug;
  const titleField = payload.collections[collection].config.admin.useAsTitle ?? "id";
  const doc = await payload.findByID({
    collection,
    id,
    depth: 0,
    disableErrors: true,
    locale: i18n.language === "ta" ? "ta" : "en",
  });
  const name = doc ? (doc as unknown as Record<string, unknown>)[titleField] : null;
  return <span>{typeof name === "string" ? name : "None"}</span>;
}

export function YesNoCell({ cellData }: DefaultServerCellComponentProps) {
  return (
    <span className="ip-status" data-status={cellData ? "booked" : undefined}>
      {cellData ? "Yes" : "No"}
    </span>
  );
}

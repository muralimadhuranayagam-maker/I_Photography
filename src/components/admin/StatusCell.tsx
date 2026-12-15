"use client";

import type { DefaultCellComponentProps } from "payload";
import { StatusPill } from "./StatusPill";

/** Shows an enquiry's status as a coloured label in the list. */
export function StatusCell({ cellData }: DefaultCellComponentProps) {
  return <StatusPill status={typeof cellData === "string" ? cellData : "new"} />;
}

const LABELS: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  booked: "Booked",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span className="ip-status" data-status={status}>
      {LABELS[status] ?? status}
    </span>
  );
}

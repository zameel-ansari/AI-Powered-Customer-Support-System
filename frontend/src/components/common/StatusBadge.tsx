const statuses: Record<number, string> = {
  1: "Open",
  2: "In Progress",
  3: "Resolved",
  4: "Closed",
};

export default function StatusBadge({ status }: { status: number }) {
  return (
    <span className={`badge status-${status}`}>
      {statuses[status] ?? "Unknown"}
    </span>
  );
}
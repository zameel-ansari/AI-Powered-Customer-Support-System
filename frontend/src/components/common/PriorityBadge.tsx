const priorities: Record<number, string> = {
  1: "Low",
  2: "Medium",
  3: "High",
  4: "Critical",
};

export default function PriorityBadge({
  priority,
}: {
  priority: number;
}) {
  return (
    <span className={`badge priority-${priority}`}>
      {priorities[priority] ?? "Unknown"}
    </span>
  );
}
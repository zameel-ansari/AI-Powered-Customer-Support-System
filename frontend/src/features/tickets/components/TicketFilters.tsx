interface Props {
  search: string;
  status: string;
  priority: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
}

export default function TicketFilters(props: Props) {
  return (
    <div className="filters">
      <input
        placeholder="Search tickets or customers..."
        value={props.search}
        onChange={(e) => props.onSearchChange(e.target.value)}
      />

      <select
        value={props.status}
        onChange={(e) => props.onStatusChange(e.target.value)}
      >
        <option value="">All statuses</option>
        <option value="1">Open</option>
        <option value="2">In Progress</option>
        <option value="3">Resolved</option>
        <option value="4">Closed</option>
      </select>

      <select
        value={props.priority}
        onChange={(e) => props.onPriorityChange(e.target.value)}
      >
        <option value="">All priorities</option>
        <option value="1">Low</option>
        <option value="2">Medium</option>
        <option value="3">High</option>
        <option value="4">Critical</option>
      </select>
    </div>
  );
}
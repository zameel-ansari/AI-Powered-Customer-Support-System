import type { Ticket } from "../types/ticket";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
} from "../constants/ticketConstants";

interface Props {
  ticket: Ticket;
  updating: boolean;
  updateError: string;
  onUpdateStatus: (status: number) => void;
  onUpdatePriority: (priority: number) => void;
}

export default function TicketInfoCard({
  ticket,
  updating,
  updateError,
  onUpdateStatus,
  onUpdatePriority,
}: Props) {
  return (
    <section className="content-card">
      <div className="content-card-header">
        <h2>Ticket Summary</h2>
      </div>

      <div className="ticket-summary-content">
        <div className="detail-item">
          <label>Ticket Number</label>
          <p>{ticket.ticketNumber}</p>
        </div>

        <div className="detail-item">
          <label>Status</label>
          <select
            className="detail-select"
            value={ticket.status}
            disabled={updating}
            onChange={(e) => onUpdateStatus(Number(e.target.value))}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="detail-item">
          <label>Priority</label>
          <select
            className="detail-select"
            value={ticket.priority}
            disabled={updating}
            onChange={(e) => onUpdatePriority(Number(e.target.value))}
          >
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {updating && (
          <p className="loading-message">Saving changes...</p>
        )}

        {updateError && (
          <p className="error-message">{updateError}</p>
        )}
      </div>
    </section>
  );
}
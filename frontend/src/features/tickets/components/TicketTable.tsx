
import { ticketService } from "../services/ticketService";
import type { Ticket } from "../types/ticket";
import StatusBadge from "../../../components/common/StatusBadge";
import PriorityBadge from "../../../components/common/PriorityBadge";
import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";

interface Props {
  tickets: Ticket[];
  onUpdated: () => void;
}

const categories: Record<number, string> = {
  1: "General",
  2: "Technical",
  3: "Billing",
  4: "Account",
};

export default function TicketTable({ tickets, onUpdated }: Props) {
  const update = async (
    ticket: Ticket,
    field: "status" | "priority",
    value: number
  ) => {
    try {
      if (field === "status") {
        await ticketService.updateStatus(ticket.id, value);
      } else {
        await ticketService.updatePriority(ticket.id, value);
      }

      onUpdated();
    } catch {
      window.alert(`Unable to update ${ticket.ticketNumber}.`);
    }
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Ticket</th>
            <th>Customer</th>
            <th>Category</th>
            <th>Assigned Agent</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>
                <strong>{ticket.title}</strong>
                <Link to={`/tickets/${ticket.id}`} className="ticket-link">
                  {ticket.ticketNumber}
                </Link>
              </td>

              <td>{ticket.customerEmail}</td>

              <td>{categories[ticket.category] ?? "Unknown"}</td>

              <td>
                {ticket.assignedToName ? (
                  <span className="ticket-assignee">
                    <UserRound size={15} />
                    {ticket.assignedToName}
                  </span>
                ) : (
                  <span className="ticket-unassigned">Unassigned</span>
                )}
              </td>

              <td>
                <PriorityBadge priority={ticket.priority} />
                <select
                  aria-label={`Change priority for ${ticket.ticketNumber}`}
                  className="inline-select"
                  value={ticket.priority}
                  onChange={(e) =>
                    update(ticket, "priority", Number(e.target.value))
                  }
                >
                  <option value="1">Low</option>
                  <option value="2">Medium</option>
                  <option value="3">High</option>
                  <option value="4">Critical</option>
                </select>
              </td>

              <td>
                <StatusBadge status={ticket.status} />
                <select
                  aria-label={`Change status for ${ticket.ticketNumber}`}
                  className="inline-select"
                  value={ticket.status}
                  onChange={(e) =>
                    update(ticket, "status", Number(e.target.value))
                  }
                >
                  <option value="1">Open</option>
                  <option value="2">In Progress</option>
                  <option value="3">Resolved</option>
                  <option value="4">Closed</option>
                </select>
              </td>

              <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}

          {tickets.length === 0 && (
            <tr>
              <td colSpan={7} className="empty-state">
                No tickets found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

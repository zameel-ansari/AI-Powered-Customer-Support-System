import { Calendar, Mail, Tag } from "lucide-react";
import type { Ticket } from "../types/ticket";

const categoryNames: Record<number, string> = {
  1: "General",
  2: "Technical",
  3: "Billing",
  4: "Account",
};

interface Props {
  ticket: Ticket;
}

export default function TicketDetails({ ticket }: Props) {
  return (
    <section className="content-card">
      <div className="content-card-header">
        <div>
          <span className="ticket-number">{ticket.ticketNumber}</span>
          <h2>{ticket.title}</h2>
        </div>
      </div>

      <div className="ticket-details-content">
        <div className="detail-item">
          <label>Description</label>
          <p>{ticket.description}</p>
        </div>

        <div className="detail-item">
          <label>Customer Email</label>
          <p>
            <Mail size={15} />
            {ticket.customerEmail}
          </p>
        </div>

        <div className="detail-item">
          <label>Category</label>
          <p>
            <Tag size={15} />
            {categoryNames[ticket.category] ?? "Unknown"}
          </p>
        </div>

        <div className="detail-item">
          <label>Created At</label>
          <p>
            <Calendar size={15} />
            {new Date(ticket.createdAt).toLocaleString()}
          </p>
        </div>

        {ticket.updatedAt && (
          <div className="detail-item">
            <label>Last Updated</label>
            <p>{new Date(ticket.updatedAt).toLocaleString()}</p>
          </div>
        )}
      </div>
    </section>
  );
}
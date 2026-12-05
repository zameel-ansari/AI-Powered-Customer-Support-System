
import { useState } from "react";
import type { FormEvent } from "react";

import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

import { publicTicketService } from "../services/publicTicketService";
import type { TrackTicketResponse } from "../services/publicTicketService";

export default function TrackTicketPage() {
  const [ticketNumber, setTicketNumber] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [ticket, setTicket] = useState<TrackTicketResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setTicket(null);

    try {
      const result = await publicTicketService.trackTicket({
        ticketNumber: ticketNumber.trim(),
        customerEmail: customerEmail.trim(),
      });

      setTicket(result);
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Ticket not found. Please check your ticket number and email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="public-layout">
      <PublicHeader />

      <main className="public-form-container">
        <div className="public-form-heading">
          <h1>Track Your Ticket</h1>
          <p>
            Enter your ticket number and email address to check
            the latest status of your support request.
          </p>
        </div>

        <form className="ticket-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label>Ticket Number *</label>
            <input
              required
              value={ticketNumber}
              onChange={(e) => setTicketNumber(e.target.value)}
              placeholder="Example: TKT-12345678"
            />
          </div>

          <div className="form-group">
            <label>Customer Email *</label>
            <input
              required
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>

          <div className="form-actions full-width">
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Checking..." : "Track Ticket"}
            </button>
          </div>
        </form>

        {ticket && (
          <section className="public-tracking-result">
            <div className="tracking-result-header">
              <h2>Ticket Details</h2>
              <span className="tracking-ticket-number">
                {ticket.ticketNumber}
              </span>
            </div>

            <h3 className="tracking-ticket-title">{ticket.title}</h3>

            <div className="tracking-details">
              <div className="tracking-detail-item">
                <span>Current Status</span>
                <strong className="tracking-status">{ticket.status}</strong>
              </div>

              <div className="tracking-detail-item">
                <span>Priority</span>
                <strong className="tracking-priority">
                  {ticket.priority}
                </strong>
              </div>

              <div className="tracking-detail-item">
                <span>Created On</span>
                <strong>
                  {new Date(ticket.createdAt).toLocaleString()}
                </strong>
              </div>

              <div className="tracking-detail-item">
                <span>Last Updated</span>
                <strong>
                  {ticket.updatedAt
                    ? new Date(ticket.updatedAt).toLocaleString()
                    : "Not updated yet"}
                </strong>
              </div>
            </div>
          </section>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import CreateTicketForm from "../../tickets/components/CreateTicketForm";
import type { CreateTicketResponse } from "../../tickets/types/ticket";

import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

export default function SubmitTicketPage() {
  const navigate = useNavigate();
  const [ticket, setTicket] = useState<CreateTicketResponse | null>(null);

  return (
    <div className="public-layout">
      <PublicHeader />

      <main className="public-form-container">
        {ticket ? (
          <div className="public-form-heading">
            <h1>Ticket Submitted Successfully!</h1>
            <p>
              Your support request has been received.
              Keep your ticket number for future tracking.
            </p>

            <div className="ticket-success-card">
              <span>Your Ticket Number</span>
              <h2>{ticket.ticketNumber}</h2>
              <p>{ticket.title}</p>
            </div>

            <Link to="/track-ticket" className="public-primary-btn">
              Track Your Ticket
            </Link>
          </div>
        ) : (
          <>
            <div className="public-form-heading">
              <h1>Submit a Support Ticket</h1>
              <p>
                Tell us about your issue. Our support team will
                review your request and get back to you.
              </p>
            </div>

            <CreateTicketForm
              onSuccess={setTicket}
              onCancel={() => navigate("/")}
            />
          </>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}

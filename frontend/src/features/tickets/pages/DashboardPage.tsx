import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageHeader from "../../../components/common/PageHeader";
import StatCard from "../../../components/common/StatCard";
import { useTickets } from "../hooks/useTickets";

export default function DashboardPage() {
  const { tickets, totalCount, loading, error } = useTickets();

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of your customer support operations."
      />

      <section className="stats-grid">
        <StatCard label="Total tickets" value={totalCount} icon="▤" />
        <StatCard label="Tickets loaded" value={tickets.length} icon="◷" />
        <StatCard label="Page size" value="10" icon="▦" />
      </section>

      <section className="content-panel">
        <div className="panel-heading">
          <h2>Recent Tickets</h2>

          <Link to="/tickets" className="view-all-link">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="loading-message">Loading dashboard...</p>
        ) : (
          <ul className="recent-list">
            {tickets.slice(0, 5).map((ticket) => (
              <li key={ticket.id}>
                <div>
                  <strong>{ticket.title}</strong>
                  <small>{ticket.ticketNumber}</small>
                </div>

                <span>{ticket.customerEmail}</span>

                <Link
                  to={`/tickets/${ticket.id}`}
                  className="ticket-details-link"
                >
                  Details <ArrowRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
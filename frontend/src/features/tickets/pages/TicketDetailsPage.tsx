
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import PageHeader from "../../../components/common/PageHeader";
import TicketDetails from "../components/TicketDetails";
import TicketInfoCard from "../components/TicketInfoCard";
import TicketComments from "../components/TicketComments";
import TicketAssignment from "../components/TicketAssignment";
import { useTicketDetails } from "../hooks/useTicketDetails";

export default function TicketDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    ticket,
    loading,
    error,
    updateError,
    updating,
    updateStatus,
    updatePriority,
  } = useTicketDetails(id);

  if (loading) {
    return <p className="loading-message">Loading ticket details...</p>;
  }

  if (error || !ticket) {
    return (
      <div className="content-panel">
        <p className="error-message">
          {error || "Ticket not found."}
        </p>

        <button
          className="btn-secondary"
          onClick={() => navigate("/tickets")}
        >
          Back to Tickets
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Ticket Details"
        description={`View information for ${ticket.ticketNumber}`}
        action={
          <button
            className="btn-secondary"
            onClick={() => navigate("/tickets")}
          >
            <ArrowLeft size={16} />
            Back to Tickets
          </button>
        }
      />

      <div className="ticket-details-layout">
        <TicketDetails ticket={ticket} />

        <TicketInfoCard
          ticket={ticket}
          updating={updating}
          updateError={updateError}
          onUpdateStatus={updateStatus}
          onUpdatePriority={updatePriority}
        />

        <TicketAssignment
          ticketId={ticket.id}
          assignedToUserId={ticket.assignedToUserId}
          assignedToName={ticket.assignedToName}
          assignedAt={ticket.assignedAt}
          onUpdated={async () => {
            window.location.reload();
          }}
        />

        <TicketComments ticketId={ticket.id} />
      </div>
    </div>
  );
}

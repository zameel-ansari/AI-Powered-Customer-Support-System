
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import CreateTicketForm from "../components/CreateTicketForm";

export default function CreateTicketPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/tickets");
  };

  const handleCancel = () => {
    navigate("/tickets");
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Create Ticket"
        description="Create and assign a new customer support ticket"
      />

      <div className="content-card">
        <div className="content-card-header">
          <h2>Ticket Information</h2>
          <p>Enter the customer and issue details below.</p>
        </div>

        <CreateTicketForm
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

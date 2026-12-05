
import { useState } from "react";
import type { FormEvent } from "react";

import { ticketService } from "../services/ticketService";
import { validateTicket } from "../validation/ticketSchema";
import CategoryDropdown from "../../categories/components/CategoryDropdown";

import type { CreateTicketRequest,CreateTicketResponse } from "../types/ticket";
import type { TicketValidationErrors } from "../validation/ticketSchema";

interface CreateTicketFormProps {
  onSuccess: (response: CreateTicketResponse) => void;
  onCancel: () => void;
}

const initialValues: CreateTicketRequest = {
  title: "",
  description: "",
  customerName: "",
  customerEmail: "",
  priority: "Medium",
  category: 0,
};

export default function CreateTicketForm({
  onSuccess,
  onCancel,
}: CreateTicketFormProps) {
  const [values, setValues] = useState<CreateTicketRequest>(initialValues);
  const [errors, setErrors] = useState<TicketValidationErrors>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (
    field: keyof CreateTicketRequest,
    value: string | number
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateTicket(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);
      setApiError("");

      const response = await ticketService.createTicket(values);

        setValues(initialValues);
        onSuccess(response);
    } catch (error) {
      console.error("Create ticket failed:", error);
      setApiError("Unable to create ticket. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      {apiError && <div className="form-error">{apiError}</div>}

      <div className="form-group">
        <label>Ticket Title *</label>
        <input
          minLength={5}
          maxLength={150}
          value={values.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Enter ticket title"
        />
        {errors.title && (
          <small className="field-error">{errors.title}</small>
        )}
      </div>

      <div className="form-group">
        <label>Customer Name *</label>
        <input
          minLength={5}
          maxLength={100}
          value={values.customerName}
          onChange={(e) => handleChange("customerName", e.target.value)}
          placeholder="Enter customer name"
        />
        {errors.customerName && (
          <small className="field-error">{errors.customerName}</small>
        )}
      </div>

      <div className="form-group">
        <label>Customer Email *</label>
        <input
          type="email"
          value={values.customerEmail}
          onChange={(e) => handleChange("customerEmail", e.target.value)}
          placeholder="Enter customer email"
        />
        {errors.customerEmail && (
          <small className="field-error">{errors.customerEmail}</small>
        )}
      </div>

      <CategoryDropdown
        value={values.category}
        onChange={(value) => handleChange("category", value)}
        error={errors.category}
      />

      <div className="form-group">
        <label>Priority *</label>
        <select
          value={values.priority}
          onChange={(e) => handleChange("priority", e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      <div className="form-group full-width">
        <label>Description *</label>
        <textarea
        rows={5}
        minLength={10}
        maxLength={2000}
        value={values.description}
        onChange={(e) => handleChange("description", e.target.value)}
        placeholder="Describe the issue..."
        />
        {errors.description && (
          <small className="field-error">{errors.description}</small>
        )}
      </div>

      <div className="form-actions full-width">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Creating..." : "Create Ticket"}
        </button>
      </div>
    </form>
  );
}

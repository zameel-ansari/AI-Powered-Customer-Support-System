
import type { CreateTicketRequest } from "../types/ticket";

export interface TicketValidationErrors {
  title?: string;
  description?: string;
  customerName?: string;
  customerEmail?: string;
  priority?: string;
  category?: string;
}

export const validateTicket = (
  values: CreateTicketRequest
): TicketValidationErrors => {
  const errors: TicketValidationErrors = {};

  // Title: 5–150 characters
  const title = values.title.trim();

  if (!title) {
    errors.title = "Ticket title is required";
  } else if (title.length < 5 || title.length > 150) {
    errors.title = "Title must be between 5 and 150 characters";
  }

  // Description: 10–2000 characters
  const description = values.description.trim();

  if (!description) {
    errors.description = "Description is required";
  } else if (description.length < 10 || description.length > 2000) {
    errors.description =
      "Description must be between 10 and 2000 characters";
  }

  // Customer Name: frontend-only validation for now
  const customerName = values.customerName.trim();

  if (!customerName) {
    errors.customerName = "Customer name is required";
  } else if (customerName.length < 2 || customerName.length > 100) {
    errors.customerName =
      "Customer name must be between 2 and 100 characters";
  }

  // Customer Email
  const email = values.customerEmail.trim();

  if (!email) {
    errors.customerEmail = "Customer email is required";
  } else if (email.length > 254) {
    errors.customerEmail = "Email cannot exceed 254 characters";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.customerEmail = "Enter a valid email address";
  }

  // Category
  if (![1, 2, 3, 4].includes(values.category)) {
    errors.category = "Please select a valid category";
  }

  return errors;
};

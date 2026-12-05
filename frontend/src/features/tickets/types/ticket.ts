
export interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  customerEmail: string;
  category: number;
  priority: number;
  status: number;
  createdAt: string;
  updatedAt?: string | null;

  assignedToUserId?: string | null;
  assignedToName?: string | null;
  assignedAt?: string | null;
}

export interface TicketResponse {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  data: Ticket[];
}

export interface TicketQuery {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
  priority?: string;
  assignedToUserId?: string;
}

export interface CreateTicketRequest {
  title: string;
  description: string;
  customerName: string;
  customerEmail: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  category: number;
}

export interface CreateTicketResponse {
  id: string;
  ticketNumber: string;
  title: string;
  status: number;
  priority: number;
}

export interface SupportAgent {
  id: string;
  fullName: string;
  email: string;
}

export interface TicketAssignment {
  ticketId: string;
  assignedToUserId: string | null;
  assignedToName: string | null;
  assignedAt: string | null;
}

export interface TicketAssignmentHistory {
  id: string;
  ticketId: string;
  previousUserId: string | null;
  assignedToUserId: string | null;
  previousUserName: string | null;
  assignedToName: string | null;
  changedByUserId: string;
  changedByName: string;
  changedAt: string;
}

export interface AssignTicketRequest {
  assignedToUserId: string | null;
}

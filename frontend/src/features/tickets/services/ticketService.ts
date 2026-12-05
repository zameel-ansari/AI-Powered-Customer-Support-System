
import api from "../../../services/api";
import type {
  Ticket,
  TicketQuery,
  TicketResponse,
  CreateTicketRequest,
  CreateTicketResponse,
  SupportAgent,
  TicketAssignment,
  TicketAssignmentHistory,
  AssignTicketRequest,
} from "../types/ticket";

export const ticketService = {
  async getTickets(query: TicketQuery): Promise<TicketResponse> {
    const response = await api.get<TicketResponse>("/tickets", {
      params: query,
    });
    return response.data;
  },

  async getTicketById(id: string): Promise<Ticket> {
    const response = await api.get<Ticket>(`/tickets/${id}`);
    return response.data;
  },

  async updateStatus(id: string, status: number): Promise<Ticket> {
    const response = await api.patch<Ticket>(`/tickets/${id}/status`, {
      status,
    });
    return response.data;
  },

  async updatePriority(id: string, priority: number): Promise<Ticket> {
    const response = await api.patch<Ticket>(`/tickets/${id}/priority`, {
      priority,
    });
    return response.data;
  },

  async createTicket(
    payload: CreateTicketRequest
  ): Promise<CreateTicketResponse> {
    const response = await api.post<CreateTicketResponse>("/tickets", {
      title: payload.title,
      description: payload.description,
      customerEmail: payload.customerEmail,
      category: payload.category,
    });
    return response.data;
  },

  async getAgents(): Promise<SupportAgent[]> {
    const response = await api.get<SupportAgent[]>("/tickets/agents");
    return response.data;
  },

  async assignTicket(
    ticketId: string,
    payload: AssignTicketRequest
  ): Promise<TicketAssignment> {
    const response = await api.put<TicketAssignment>(
      `/tickets/${ticketId}/assignment`,
      payload
    );
    return response.data;
  },

  async getAssignmentHistory(
    ticketId: string
  ): Promise<TicketAssignmentHistory[]> {
    const response = await api.get<TicketAssignmentHistory[]>(
      `/tickets/${ticketId}/assignment/history`
    );
    return response.data;
  },
};

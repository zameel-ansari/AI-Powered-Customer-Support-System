import api from "../../../services/api";

export interface TrackTicketRequest {
  ticketNumber: string;
  customerEmail: string;
}

export interface TrackTicketResponse {
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string | null;
}

export const publicTicketService = {
  async trackTicket(
    request: TrackTicketRequest
  ): Promise<TrackTicketResponse> {
    const response = await api.post<TrackTicketResponse>(
      "/tickets/track",
      request
    );

    return response.data;
  },
};
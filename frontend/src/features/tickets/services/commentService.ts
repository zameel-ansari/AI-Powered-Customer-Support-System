import api from "../../../services/api";
import type {
  TicketComment,
  CreateCommentRequest,
} from "../types/comment";

export const commentService = {
  async getComments(ticketId: string): Promise<TicketComment[]> {
    const response = await api.get<TicketComment[]>(
      `/tickets/${ticketId}/comments`
    );
    return response.data;
  },

  async addComment(
    ticketId: string,
    payload: CreateCommentRequest
  ): Promise<TicketComment> {
    const response = await api.post<TicketComment>(
      `/tickets/${ticketId}/comments`,
      payload
    );
    return response.data;
  },
};
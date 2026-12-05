export interface TicketComment {
  id: string;
  ticketId: string;
  commentText: string;
  author: string;
  createdAt: string;
}

export interface CreateCommentRequest {
  commentText: string;
  author: string;
}
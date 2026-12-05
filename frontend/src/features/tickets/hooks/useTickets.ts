import { useCallback, useEffect, useState } from "react";
import { ticketService } from "../services/ticketService";
import type { Ticket, TicketQuery } from "../types/ticket";

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [query, setQuery] = useState<TicketQuery>({
    page: 1,
    pageSize: 10,
  });

  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTickets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await ticketService.getTickets(query);

      setTickets(result.data);
      setTotalCount(result.totalCount);
      setTotalPages(result.totalPages);
    } catch {
      setError("Unable to load tickets. Please check the API connection.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(loadTickets, 300);
    return () => clearTimeout(timer);
  }, [loadTickets]);

  const updateQuery = (changes: Partial<TicketQuery>) => {
    setQuery((current) => ({
      ...current,
      ...changes,
    }));
  };

  return {
    tickets,
    query,
    totalCount,
    totalPages,
    loading,
    error,
    loadTickets,
    updateQuery,
  };
}
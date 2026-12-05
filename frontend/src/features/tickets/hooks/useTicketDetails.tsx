import { useEffect, useState } from "react";
import { ticketService } from "../services/ticketService";
import type { Ticket } from "../types/ticket";

export function useTicketDetails(id?: string) {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadTicket = async () => {
      if (!id) {
        setError("Invalid ticket ID");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await ticketService.getTicketById(id);
        setTicket(data);
      } catch (err) {
        console.error("Failed to load ticket:", err);
        setError("Unable to load ticket details.");
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [id]);

  const updateStatus = async (status: number) => {
    if (!id) return;

    try {
      setUpdating(true);
      setUpdateError("");

      const updatedTicket = await ticketService.updateStatus(id, status);
      setTicket(updatedTicket);
    } catch (err) {
      console.error("Failed to update status:", err);
      setUpdateError("Unable to update ticket status.");
    } finally {
      setUpdating(false);
    }
  };

  const updatePriority = async (priority: number) => {
    if (!id) return;

    try {
      setUpdating(true);
      setUpdateError("");

      const updatedTicket = await ticketService.updatePriority(id, priority);
      setTicket(updatedTicket);
    } catch (err) {
      console.error("Failed to update priority:", err);
      setUpdateError("Unable to update ticket priority.");
    } finally {
      setUpdating(false);
    }
  };

  return {
    ticket,
    loading,
    error,
    updateError,
    updating,
    updateStatus,
    updatePriority,
  };
}
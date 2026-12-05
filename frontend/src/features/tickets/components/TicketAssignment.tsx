
import { useEffect, useState } from "react";
import { UserRound, History, UserCheck } from "lucide-react";

import { ticketService } from "../services/ticketService";
import type {
  SupportAgent,
  TicketAssignmentHistory,
} from "../types/ticket";
import { useAuth } from "../../auth/hooks/useAuth";

interface Props {
  ticketId: string;
  assignedToUserId?: string | null;
  assignedToName?: string | null;
  assignedAt?: string | null;
  onUpdated: () => Promise<void> | void;
}

export default function TicketAssignment({
  ticketId,
  assignedToUserId,
  assignedToName,
  assignedAt,
  onUpdated,
}: Props) {
  const { user } = useAuth();
  const isAdmin = user?.roles?.includes("Admin") ?? false;

  const [agents, setAgents] = useState<SupportAgent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState(
    assignedToUserId ?? ""
  );
  const [history, setHistory] = useState<TicketAssignmentHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAgents() {
      try {
        const result = await ticketService.getAgents();
        if (active) setAgents(result);
      } catch {
        if (active) setError("Unable to load support agents.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAgents();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setSelectedAgent(assignedToUserId ?? "");
  }, [assignedToUserId]);

  const handleAssignment = async () => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await ticketService.assignTicket(ticketId, {
        assignedToUserId: selectedAgent || null,
      });

      await onUpdated();
      setSuccess(
        selectedAgent ? "Ticket assigned successfully." : "Ticket unassigned successfully."
      );
    } catch {
      setError("Unable to update ticket assignment.");
    } finally {
      setSaving(false);
    }
  };

  const loadHistory = async () => {
    const nextShowHistory = !showHistory;
    setShowHistory(nextShowHistory);

    if (!nextShowHistory) return;

    try {
      const result = await ticketService.getAssignmentHistory(ticketId);
      setHistory(result);
    } catch {
      setError("Unable to load assignment history.");
    }
  };

  return (
    <section className="content-panel assignment-panel">
      <div className="assignment-heading">
        <div>
          <h2>Ticket Assignment</h2>
          <p>Manage the support agent responsible for this ticket.</p>
        </div>
        <UserRound size={21} />
      </div>

      <div className="current-assignment">
        <div className="assignment-avatar">
          <UserCheck size={20} />
        </div>

        <div>
          <span className="assignment-label">Currently assigned to</span>
          <strong>{assignedToName || "Unassigned"}</strong>
          {assignedAt && (
            <small>
              Assigned {new Date(assignedAt).toLocaleString()}
            </small>
          )}
        </div>
      </div>

      {isAdmin && (
        <>
          <div className="assignment-form">
            <label htmlFor="support-agent">Select support agent</label>

            <select
              id="support-agent"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              disabled={loading || saving}
            >
              <option value="">Unassigned</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.fullName} ({agent.email})
                </option>
              ))}
            </select>

            <button
              className="btn-primary"
              onClick={handleAssignment}
              disabled={
                loading ||
                saving ||
                selectedAgent === (assignedToUserId ?? "")
              }
            >
              {saving ? "Saving..." : "Save Assignment"}
            </button>
          </div>
        </>
      )}

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="assignment-history-toggle">
        <button
          type="button"
          className="btn-secondary"
          onClick={loadHistory}
        >
          <History size={16} />
          {showHistory ? "Hide History" : "View Assignment History"}
        </button>
      </div>

      {showHistory && (
        <div className="assignment-history">
          {history.length === 0 ? (
            <p className="empty-message">No assignment history available.</p>
          ) : (
            history.map((item) => (
              <div className="history-item" key={item.id}>
                <div>
                  <strong>
                    {item.assignedToName
                      ? `Assigned to ${item.assignedToName}`
                      : "Ticket unassigned"}
                  </strong>
                  <p>
                    Changed by {item.changedByName}
                  </p>
                </div>
                <small>
                  {new Date(item.changedAt).toLocaleString()}
                </small>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}

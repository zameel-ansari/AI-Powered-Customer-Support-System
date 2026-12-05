
import { useEffect, useState } from "react";

import PageHeader from "../../../components/common/PageHeader";
import TicketFilters from "../components/TicketFilters";
import TicketTable from "../components/TicketTable";
import TicketPagination from "../components/TicketPagination";
import { useTickets } from "../hooks/useTickets";
import { useAuth } from "../../auth/hooks/useAuth";
import { ticketService } from "../services/ticketService";
import type { SupportAgent } from "../types/ticket";

export default function TicketsPage() {
  const { user } = useAuth();

  const {
    tickets,
    query,
    totalCount,
    totalPages,
    loading,
    error,
    loadTickets,
    updateQuery,
  } = useTickets();

  const [search, setSearch] = useState("");
  const [agents, setAgents] = useState<SupportAgent[]>([]);
  const [agentsLoading, setAgentsLoading] = useState(false);

  const isAdmin = user?.roles.includes("Admin") ?? false;

  useEffect(() => {
    if (!isAdmin) return;

    const loadAgents = async () => {
      try {
        setAgentsLoading(true);
        const data = await ticketService.getAgents();
        setAgents(data);
      } catch (err) {
        console.error("Failed to load support agents:", err);
      } finally {
        setAgentsLoading(false);
      }
    };

    loadAgents();
  }, [isAdmin]);

  const changeSearch = (value: string) => {
    setSearch(value);
    updateQuery({ search: value || undefined, page: 1 });
  };

  const showMyTickets = () => {
    if (!user) return;

    updateQuery({
      assignedToUserId: user.id,
      page: 1,
    });
  };

  const showAllTickets = () => {
    updateQuery({
      assignedToUserId: undefined,
      page: 1,
    });
  };

  return (
    <>
      <PageHeader
        title="Support Tickets"
        description="Manage, search and track customer support requests."
      />

      <section className="content-panel">
        <div className="panel-heading">
          <h2>All Tickets</h2>
          <span>{totalCount} records</span>
        </div>

        <div className="ticket-assignment-filters">
          <div className="ticket-view-actions">
            <button
              type="button"
              className={
                query.assignedToUserId === user?.id
                  ? "btn-secondary active"
                  : "btn-secondary"
              }
              onClick={showMyTickets}
            >
              My Tickets
            </button>

            {isAdmin && (
              <button
                type="button"
                className={
                  !query.assignedToUserId
                    ? "btn-secondary active"
                    : "btn-secondary"
                }
                onClick={showAllTickets}
              >
                All Tickets
              </button>
            )}
          </div>

          {isAdmin && (
            <div className="agent-filter">
              <label htmlFor="agentFilter">Assigned Agent</label>

              <select
                id="agentFilter"
                value={query.assignedToUserId ?? ""}
                disabled={agentsLoading}
                onChange={(e) =>
                  updateQuery({
                    assignedToUserId: e.target.value || undefined,
                    page: 1,
                  })
                }
              >
                <option value="">All Agents</option>

                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.fullName}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <TicketFilters
          search={search}
          status={query.status ?? ""}
          priority={query.priority ?? ""}
          onSearchChange={changeSearch}
          onStatusChange={(value) =>
            updateQuery({ status: value || undefined, page: 1 })
          }
          onPriorityChange={(value) =>
            updateQuery({ priority: value || undefined, page: 1 })
          }
        />

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p className="loading-message">Loading tickets...</p>
        ) : (
          <TicketTable tickets={tickets} onUpdated={loadTickets} />
        )}

        <TicketPagination
          page={query.page}
          totalPages={totalPages}
          onPageChange={(page) => updateQuery({ page })}
        />
      </section>
    </>
  );
}

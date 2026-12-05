import { NavLink } from "react-router-dom";
import { LayoutDashboard, Ticket, Users, ShieldCheck } from "lucide-react";
import { useAuth } from "../../features/auth/hooks/useAuth";

export default function Sidebar() {
  const { user } = useAuth();

  const isAdmin = user?.roles.includes("Admin");

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">S</div>
        <span>SupportFlow</span>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav className="navigation">
        <NavLink to="/dashboard" className="nav-item">
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/tickets" className="nav-item">
          <Ticket size={18} />
          Tickets
        </NavLink>

        {isAdmin && (
          <>
            <div className="nav-label admin-nav-label">ADMINISTRATION</div>

            <NavLink to="/users" className="nav-item">
              <Users size={18} />
              User Management
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-avatar">
          {user?.fullName
            ?.split(" ")
            .map((name) => name[0])
            .join("")
            .substring(0, 2)
            .toUpperCase() || "SA"}
        </div>

        <div>
          <strong>{user?.fullName || "Support User"}</strong>
          <small>
            {isAdmin ? (
              <>
                <ShieldCheck size={12} /> Administrator
              </>
            ) : (
              "Support Agent"
            )}
          </small>
        </div>
      </div>
    </aside>
  );
}
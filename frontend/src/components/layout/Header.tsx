import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, ChevronDown, LogOut } from "lucide-react";
import { useAuth } from "../../features/auth/hooks/useAuth";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const initials = user?.fullName
    ?.split(" ")
    .map((name) => name[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <header className="topbar">
      <span className="breadcrumb">Support Platform / Workspace</span>

      <div className="header-user">
        <span className="system-indicator">● System operational</span>

        <div className="profile-dropdown">
          <button
            className="profile-trigger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <User size={16} />
            <span className="user-avatar">{initials || "SA"}</span>
            <ChevronDown size={15} />
          </button>

          {menuOpen && (
            <div className="profile-menu">
              <div className="profile-menu-user">
                <strong>{user?.fullName}</strong>
                <span>{user?.email}</span>
              </div>

              <div className="profile-menu-divider" />

              <button onClick={handleLogout} className="profile-menu-logout">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
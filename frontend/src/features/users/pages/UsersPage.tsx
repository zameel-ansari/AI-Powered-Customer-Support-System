import { useEffect, useState } from "react";
import { Plus, RefreshCw, Users } from "lucide-react";
import userService from "../services/userService";
import type { User } from "../types/user";
import PageHeader from "../../../components/common/PageHeader";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "SupportAgent",
  });

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");
      setUsers(await userService.getAll());
    } catch {
      setError("Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setError("");
      await userService.create(form);
      setSuccess("User created successfully.");
      setShowCreate(false);
      setForm({
        fullName: "",
        email: "",
        password: "",
        role: "SupportAgent",
      });
      await loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to create user.");
    }
  };

  const handleStatus = async (user: User) => {
    try {
      setError("");
      await userService.updateStatus(user.id, !user.isActive);
      setSuccess(`User ${user.isActive ? "deactivated" : "activated"}.`);
      await loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to update user status.");
    }
  };

  const handleRole = async (user: User, role: string) => {
    try {
      setError("");
      await userService.updateRole(user.id, role);
      setSuccess("User role updated.");
      await loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to update user role.");
    }
  };

  return (
    <div className="users-page">
      <PageHeader
        title="User Management"
        description="Manage support agents and administrator access."
      />

      <div className="users-toolbar">
        <div className="users-count">
          <Users size={18} />
          <strong>{users.length}</strong>
          <span>registered users</span>
        </div>

        <div className="users-actions">
          <button className="secondary-button" onClick={loadUsers}>
            <RefreshCw size={16} /> Refresh
          </button>
          <button
            className="primary-button"
            onClick={() => setShowCreate(!showCreate)}
          >
            <Plus size={17} /> Add User
          </button>
        </div>
      </div>

      {error && <div className="users-alert error">{error}</div>}
      {success && <div className="users-alert success">{success}</div>}

      {showCreate && (
        <form className="user-create-form" onSubmit={handleCreate}>
          <h3>Create User</h3>

          <div className="user-form-grid">
            <label>
              Full name
              <input
                required
                value={form.fullName}
                onChange={(e) =>
                  setForm({ ...form, fullName: e.target.value })
                }
              />
            </label>

            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </label>

            <label>
              Temporary password
              <input
                required
                type="password"
                minLength={8}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </label>

            <label>
              Role
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              >
                <option value="SupportAgent">Support Agent</option>
                <option value="Admin">Administrator</option>
              </select>
            </label>
          </div>

          <div className="user-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Create User
            </button>
          </div>
        </form>
      )}

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Change Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6}>Loading users...</td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={6}>No users found.</td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.fullName}</strong>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.roles.join(", ")}</td>
                  <td>
                    <span
                      className={`user-status ${
                        user.isActive ? "active" : "inactive"
                      }`}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <select
                      value={user.roles[0] || "SupportAgent"}
                      onChange={(e) => handleRole(user, e.target.value)}
                      disabled={!user.isActive}
                    >
                      <option value="SupportAgent">Support Agent</option>
                      <option value="Admin">Administrator</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className={`user-action-button ${
                        user.isActive ? "deactivate" : "activate"
                      }`}
                      onClick={() => handleStatus(user)}
                    >
                      {user.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
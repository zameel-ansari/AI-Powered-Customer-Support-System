
import { Link, Navigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="login-page">
      <div className="login-panel">
        
        <h1>Support Platform</h1>
        <LoginForm />
        <br></br>
        <Link to="/" className="login-home-link">
          ← Back to Homepage
        </Link>
      </div>
      
    </div>
  );
}

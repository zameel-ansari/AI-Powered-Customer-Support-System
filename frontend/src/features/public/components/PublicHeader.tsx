import { Link } from "react-router-dom";
import { Headset } from "lucide-react";

export default function PublicHeader() {
  return (
    <header className="public-header">
      <Link to="/" className="public-brand">
        <Headset size={25} />
        <span>SupportFlow</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/submit-ticket">Submit a Ticket</Link>
        <Link to="/track-ticket">Track Ticket</Link>
        <Link to="/login" className="public-login">
          Staff Login
        </Link>
      </nav>
    </header>
  );
}
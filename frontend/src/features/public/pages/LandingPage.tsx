import { Link } from "react-router-dom";
import {
  ArrowRight,
  FilePlus,
  Search,
  Headset,
  ShieldCheck,
} from "lucide-react";

import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import "../../../styles/public.css";

export default function LandingPage() {
  return (
    <div className="public-layout">
      <PublicHeader />

      <main>
        <section className="public-hero">
          <div className="public-hero-content">
            <span className="public-eyebrow">
              CUSTOMER SUPPORT CENTER
            </span>

            <h1>
              How can we
              <span> help you today?</span>
            </h1>

            <p>
              Get the support you need. Submit a request, track
              its progress, and let our team help you resolve
              your issue.
            </p>

            <div className="public-hero-actions">
              <Link to="/submit-ticket" className="public-primary-btn">
                Submit a Ticket
                <ArrowRight size={18} />
              </Link>

              <Link to="/track-ticket" className="public-secondary-btn">
                Track Existing Ticket
              </Link>
            </div>
          </div>

          <div className="public-hero-visual">
            <div className="support-visual-card">
              <div className="support-visual-icon">
                <Headset size={42} />
              </div>
              <h3>We're here to help</h3>
              <p>
                Our support team is ready to assist you with
                your questions and technical issues.
              </p>
              <div className="support-availability">
                <span />
                Support team available
              </div>
            </div>
          </div>
        </section>

        <section className="public-services">
          <div className="public-section-heading">
            <span>SUPPORT SERVICES</span>
            <h2>Get help in a few simple steps</h2>
            <p>Choose how you'd like to get assistance.</p>
          </div>

          <div className="public-service-grid">
            <Link to="/submit-ticket" className="public-service-card">
              <div className="public-service-icon">
                <FilePlus size={25} />
              </div>
              <h3>Submit a Ticket</h3>
              <p>
                Describe your issue and send a support request
                to our team.
              </p>
              <span>
                Create request <ArrowRight size={16} />
              </span>
            </Link>

            <Link to="/track-ticket" className="public-service-card">
              <div className="public-service-icon">
                <Search size={25} />
              </div>
              <h3>Track Your Ticket</h3>
              <p>
                Check the current status of your existing
                support request.
              </p>
              <span>
                Track request <ArrowRight size={16} />
              </span>
            </Link>

            <div className="public-service-card">
              <div className="public-service-icon">
                <ShieldCheck size={25} />
              </div>
              <h3>Dedicated Support</h3>
              <p>
                Your request is handled by our support team
                through a structured process.
              </p>
              <span>We're here to help</span>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
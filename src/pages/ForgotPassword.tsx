
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  ArrowLeft,
  CheckCircle2,
  FolderKanban,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import { BrandLogo } from "../components/common/BrandLogo";
import "./ForgotPassword.css";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="forgot-page">
      <div className="forgot-background-glow forgot-glow-one" />
      <div className="forgot-background-glow forgot-glow-two" />

      <div className="forgot-container">

        {/* LEFT BRAND PANEL */}
        <section className="forgot-brand-panel">
          <div className="forgot-brand-heading">
            <Link to="/" className="forgot-brand">
              <BrandLogo size={42} />
              <span>ProManage</span>
            </Link>

            <div className="forgot-brand-divider" />

            <span className="forgot-brand-subtitle">
              ENTERPRISE
              <br />
              PROJECT MANAGEMENT
            </span>
          </div>

          <div className="forgot-brand-content">
            <p className="forgot-eyebrow">
              ACCOUNT RECOVERY
            </p>

            <h1>
              Your Workspace.
              <br />
              <span>Always Within</span>
              <br />
              Reach.
            </h1>

            <p className="forgot-brand-description">
              Regain access to your workspace and get back
              to managing projects, collaborating with teams
              and achieving your goals.
            </p>

            <div className="forgot-feature-list">
              <div className="forgot-feature">
                <div className="forgot-feature-icon">
                  <FolderKanban size={19} />
                </div>
                <div>
                  <strong>Your Projects</strong>
                  <span>Everything in one place</span>
                </div>
              </div>

              <div className="forgot-feature">
                <div className="forgot-feature-icon">
                  <Users size={19} />
                </div>
                <div>
                  <strong>Your Team</strong>
                  <span>Stay connected</span>
                </div>
              </div>

              <div className="forgot-feature">
                <div className="forgot-feature-icon">
                  <ChartNoAxesCombined size={19} />
                </div>
                <div>
                  <strong>Your Progress</strong>
                  <span>Keep moving forward</span>
                </div>
              </div>
            </div>
          </div>

          <div className="forgot-brand-footer">
            <span>PROJECTS</span>
            <span>PEOPLE</span>
            <span>PERFORMANCE</span>
          </div>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="forgot-form-panel">
          <div className="forgot-form-card">

            {!submitted ? (
              <>
                <div className="forgot-form-icon">
                  <Mail size={25} />
                </div>

                <div className="forgot-form-heading">
                  <h2>Forgot Password?</h2>
                  <p>
                    Enter your registered email address and
                    we'll help you reset your password.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="forgot-input-group">
                    <label htmlFor="forgot-email">
                      Email Address
                    </label>

                    <div className="forgot-input-wrapper">
                      <Mail size={17} />

                      <input
                        id="forgot-email"
                        type="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(event) =>
                          setEmail(event.target.value)
                        }
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="forgot-submit-button"
                  >
                    Send Reset Instructions
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            ) : (
              <div className="forgot-success">
                <div className="forgot-success-icon">
                  <CheckCircle2 size={34} />
                </div>

                <h2>Check Your Email</h2>

                <p>
                  If an account exists for{" "}
                  <strong>{email}</strong>, password reset
                  instructions will be sent to that address.
                </p>

                <button
                  type="button"
                  className="forgot-submit-button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                  }}
                >
                  Try Another Email
                </button>
              </div>
            )}

            <div className="forgot-divider" />

            <Link to="/login" className="forgot-back-login">
              <ArrowLeft size={16} />
              Back to Log In
            </Link>

            <Link to="/" className="forgot-back-home">
              Back to ProManage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

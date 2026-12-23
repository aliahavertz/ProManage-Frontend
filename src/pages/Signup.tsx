
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  FolderKanban,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import { BrandLogo } from "../components/common/BrandLogo";
import "./Signup.css";

export function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    alert(
      "Registration interface is ready. Account creation will be connected to the backend later."
    );
  };

  return (
    <main className="signup-page">
      <div className="signup-background-glow signup-glow-one" />
      <div className="signup-background-glow signup-glow-two" />

      <div className="signup-container">
        {/* LEFT BRAND PANEL */}
        <section className="signup-brand-panel">
          <div className="signup-brand-heading">
            <Link to="/" className="signup-brand">
              <BrandLogo size={42} />
              <span>ProManage</span>
            </Link>

            <div className="signup-brand-divider" />

            <span className="signup-brand-subtitle">
              ENTERPRISE
              <br />
              PROJECT MANAGEMENT
            </span>
          </div>

          <div className="signup-brand-content">
            <p className="signup-eyebrow">
              START YOUR WORKSPACE
            </p>

            <h1>
              Build Better.
              <br />
              <span>Work Smarter.</span>
              <br />
              Achieve More.
            </h1>

            <p className="signup-brand-description">
              Bring your projects, people and resources together
              in one powerful workspace designed for productivity.
            </p>

            <div className="signup-feature-list">
              <div className="signup-feature">
                <div className="signup-feature-icon">
                  <FolderKanban size={19} />
                </div>
                <div>
                  <strong>Project Planning</strong>
                  <span>Organize every project</span>
                </div>
              </div>

              <div className="signup-feature">
                <div className="signup-feature-icon">
                  <Users size={19} />
                </div>
                <div>
                  <strong>Team Collaboration</strong>
                  <span>Keep everyone connected</span>
                </div>
              </div>

              <div className="signup-feature">
                <div className="signup-feature-icon">
                  <ChartNoAxesCombined size={19} />
                </div>
                <div>
                  <strong>Performance Insights</strong>
                  <span>Make data-driven decisions</span>
                </div>
              </div>
            </div>
          </div>

          <div className="signup-brand-footer">
            <span>PROJECTS</span>
            <span>PEOPLE</span>
            <span>PERFORMANCE</span>
          </div>
        </section>

        {/* RIGHT SIGNUP PANEL */}
        <section className="signup-form-panel">
          <div className="signup-form-card">
            <div className="signup-form-heading">
              <h2>Create Your Account</h2>
              <p>Get started with your ProManage workspace</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="signup-input-group">
                <label htmlFor="signup-name">Full Name</label>

                <div className="signup-input-wrapper">
                  <User size={17} />
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) =>
                      setFullName(event.target.value)
                    }
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-email">Email Address</label>

                <div className="signup-input-wrapper">
                  <Mail size={17} />
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-password">Password</label>

                <div className="signup-input-wrapper">
                  <Lock size={17} />
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-confirm-password">
                  Confirm Password
                </label>

                <div className="signup-input-wrapper">
                  <Lock size={17} />
                  <input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="signup-submit-button">
                Create Account
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="signup-signup-divider" />

            <p className="signup-login-text">
              Already have an account?
              <Link to="/login">Log In</Link>
            </p>

            <Link to="/" className="signup-back-home">
              Back to ProManage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

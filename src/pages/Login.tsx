
import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  FolderKanban,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import { BrandLogo } from "../components/common/BrandLogo";
import "./Login.css";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    alert(
      "Login interface is ready. Authentication will be connected to the backend later."
    );
  };

  return (
    <main className="login-page">
      <div className="login-background-glow login-glow-one" />
      <div className="login-background-glow login-glow-two" />

      <div className="login-container">
        {/* LEFT BRAND PANEL */}
        <section className="login-brand-panel">
          <div className="login-brand-heading">
            <Link to="/" className="login-brand">
              <BrandLogo size={42} />
              <span>ProManage</span>
            </Link>

            <div className="login-brand-divider" />

            <span className="login-brand-subtitle">
              ENTERPRISE
              <br />
              PROJECT MANAGEMENT
            </span>
          </div>

          <div className="login-brand-content">
            <p className="login-eyebrow">
              YOUR ENTERPRISE WORKSPACE
            </p>

            <h1>
              Manage Projects.
              <br />
              <span>Empower Teams.</span>
              <br />
              Deliver Results.
            </h1>

            <p className="login-brand-description">
              A unified workspace to plan, track and optimize
              projects, resources and team performance.
            </p>

            <div className="login-feature-list">
              <div className="login-feature">
                <div className="login-feature-icon">
                  <FolderKanban size={19} />
                </div>
                <div>
                  <strong>Projects</strong>
                  <span>Plan & Track</span>
                </div>
              </div>

              <div className="login-feature">
                <div className="login-feature-icon">
                  <Users size={19} />
                </div>
                <div>
                  <strong>Resources</strong>
                  <span>Manage Teams</span>
                </div>
              </div>

              <div className="login-feature">
                <div className="login-feature-icon">
                  <ChartNoAxesCombined size={19} />
                </div>
                <div>
                  <strong>Analytics</strong>
                  <span>Measure Results</span>
                </div>
              </div>
            </div>
          </div>

          <div className="login-brand-footer">
            <span>PROJECTS</span>
            <span>PEOPLE</span>
            <span>PERFORMANCE</span>
          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="login-form-panel">
          <div className="login-form-card">
          

            <div className="login-form-heading">
              <h2>Log In to Your Account</h2>
              <p>Access your ProManage workspace</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="login-input-group">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="login-input-wrapper">
                  <Mail size={17} />

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-input-wrapper">
                  <Lock size={17} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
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

              <div className="login-form-options">
                <label className="login-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                  />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="login-submit-button"
              >
                Log In
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="login-signup-divider" />

            <p className="login-signup-text">
              Don't have an account?
              <Link to="/signup">Sign Up</Link>
            </p>

            <Link to="/" className="login-back-home">
              Back to ProManage
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

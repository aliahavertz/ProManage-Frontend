
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Menu,
  X,
  ShieldCheck,
  Workflow,
  BarChart3,
  Users,
  FolderKanban,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useState } from "react";
import "./Landing.css";
import { BrandLogo } from "../components/common/BrandLogo";
import { Header, Footer } from "ui-components";

const features = [
  {
    icon: FolderKanban,
    title: "Project Management",
    description:
      "Plan, organize and track projects with complete visibility across every stage.",
  },
  {
    icon: Users,
    title: "Resource Management",
    description:
      "Manage team capacity, assignments and availability from one central workspace.",
  },
  {
    icon: Workflow,
    title: "Task Management",
    description:
      "Keep teams aligned with clear responsibilities, priorities and deadlines.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "Turn project and financial data into meaningful insights for better decisions.",
  },
];

export function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="landing-page">
      <Header
        className="landing-header"
        logo={<BrandLogo size={28} />}
        title="ProManage"
        onLogoClick={() => navigate("/")}
        actions={
          <>
            <nav className={`landing-nav-links ${menuOpen ? "open" : ""}`}>
              <a href="#platform" onClick={() => setMenuOpen(false)}>
                Platform
              </a>
              <a href="#solutions" onClick={() => setMenuOpen(false)}>
                Solutions
              </a>
              <a href="#features" onClick={() => setMenuOpen(false)}>
                Features
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>

              <div className="landing-mobile-actions">
                <Link to="/login">Log In</Link>
                <Link to="/signup" className="landing-mobile-cta">
                  Get Started <ArrowRight size={15} />
                </Link>
              </div>
            </nav>

            <div className="landing-navbar-actions">
              <Link to="/login" className="landing-login-link">
                Log In
              </Link>

              <Link to="/signup" className="landing-get-started">
                Get Started <ArrowUpRight size={15} />
              </Link>
            </div>

            <button
              className="landing-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </>
        }
      />

      <main>
        <section className="landing-hero" id="platform">
          <div className="landing-hero-grid" />

          <div className="landing-hero-glow landing-glow-one" />
          <div className="landing-hero-glow landing-glow-two" />

          <div className="landing-hero-content">
            <div className="landing-announcement">
              <span className="announcement-dot" />
              THE NEXT GENERATION OF ENTERPRISE MANAGEMENT
              <ArrowUpRight size={13} />
            </div>

            <h1>
              Manage Projects.
              <br />
              <span>Empower Teams.</span>
              <br />
              Deliver Results.
            </h1>

            <p className="landing-hero-description">
              A unified enterprise workspace designed to simplify project
              execution, optimize resources and give your organization
              complete operational visibility.
            </p>

            <div className="landing-hero-actions">
              <Link to="/signup" className="landing-primary-button">
                Get Started Free <ArrowRight size={17} />
              </Link>

              <a href="#features" className="landing-secondary-button">
                Explore Platform <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="landing-trust-points">
              <span>
                <CheckCircle2 size={15} /> Centralized Workspace
              </span>
              <span>
                <CheckCircle2 size={15} /> Enterprise Visibility
              </span>
              <span>
                <CheckCircle2 size={15} /> Data-Driven Insights
              </span>
            </div>
          </div>

          <div className="landing-dashboard-preview">
            <div className="preview-glow" />

            <div className="preview-window">
              <div className="preview-window-top">
                <div className="preview-window-brand">
                  <span>
                    <Layers size={14} />
                  </span>
                  ProManage
                </div>
                <div className="preview-window-dots">
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div className="preview-window-body">
                <aside className="preview-sidebar">
                  <div className="preview-sidebar-logo" />
                  <div className="preview-sidebar-item active" />
                  <div className="preview-sidebar-item" />
                  <div className="preview-sidebar-item" />
                  <div className="preview-sidebar-item" />
                  <div className="preview-sidebar-item" />
                </aside>

                <div className="preview-main">
                  <div className="preview-heading">
                    <div>
                      <span>WORKSPACE OVERVIEW</span>
                      <strong>Dashboard Overview</strong>
                    </div>
                    <div className="preview-avatar">AR</div>
                  </div>

                  <div className="preview-stat-grid">
                    <div className="preview-stat">
                      <span>Total Projects</span>
                      <strong>24</strong>
                      <small>+12% this month</small>
                    </div>
                    <div className="preview-stat">
                      <span>Active Tasks</span>
                      <strong>86</strong>
                      <small>+8% this month</small>
                    </div>
                    <div className="preview-stat">
                      <span>Team Members</span>
                      <strong>48</strong>
                      <small>+6% this month</small>
                    </div>
                  </div>

                  <div className="preview-content-grid">
                    <div className="preview-project-panel">
                      <div className="preview-panel-title">
                        <strong>Project Progress</strong>
                        <span>View all</span>
                      </div>

                      {[
                        ["ERP Implementation", "75%"],
                        ["CRM Platform", "55%"],
                        ["Cloud Infrastructure", "40%"],
                      ].map(([name, progress]) => (
                        <div className="preview-project" key={name}>
                          <div>
                            <span>{name}</span>
                            <strong>{progress}</strong>
                          </div>
                          <div className="preview-track">
                            <i style={{ width: progress }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="preview-analytics-panel">
                      <strong>Performance</strong>
                      <div className="preview-chart">
                        {[35, 55, 43, 75, 60, 90, 72].map(
                          (height, index) => (
                            <i
                              key={index}
                              style={{ height: `${height}%` }}
                            />
                          )
                        )}
                      </div>
                      <span>Project analytics</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="landing-hero-bottom">
            <span>BUILT FOR MODERN ENTERPRISES</span>
            <div className="landing-bottom-line" />
            <span>PROJECTS · PEOPLE · PERFORMANCE</span>
          </div>
        </section>

        <section className="landing-intro-section" id="solutions">
          <div className="landing-section-label">
            <span /> ONE PLATFORM. COMPLETE CONTROL.
          </div>

          <h2>
            Everything your team needs.
            <br />
            <span>All in one intelligent workspace.</span>
          </h2>

          <p>
            Eliminate fragmented workflows and bring your projects, people
            and performance together through one connected enterprise platform.
          </p>
        </section>

        <section className="landing-features-section" id="features">
          <div className="landing-features-heading">
            <div>
              <div className="landing-section-label">
                <span /> POWERFUL CAPABILITIES
              </div>
              <h2>Built to manage the way enterprises work.</h2>
            </div>

            <p>
              Powerful management tools designed to help organizations
              operate with clarity, control and confidence.
            </p>
          </div>

          <div className="landing-features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article className="landing-feature-card" key={feature.title}>
                  <div className="landing-feature-icon">
                    <Icon size={22} />
                  </div>

                  <span className="landing-feature-number">
                    0{index + 1}
                  </span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <a href="#about">
                    Explore capability <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-about-section" id="about">
          <div className="landing-about-content">
            <div className="landing-section-label">
              <span /> WHY PROMANAGE
            </div>

            <h2>
              More visibility.
              <br />
              <span>Better decisions.</span>
              <br />
              Stronger outcomes.
            </h2>

            <p>
              ProManage brings operational information into one connected
              environment, helping teams stay aligned and organizations
              maintain control over their work.
            </p>

            <div className="landing-about-points">
              <div>
                <ShieldCheck size={19} />
                <span>Centralized operational visibility</span>
              </div>
              <div>
                <Workflow size={19} />
                <span>Connected project workflows</span>
              </div>
              <div>
                <Zap size={19} />
                <span>Faster, informed decision-making</span>
              </div>
            </div>
          </div>

          <div className="landing-about-visual">
            <div className="about-orbit orbit-one" />
            <div className="about-orbit orbit-two" />
            <div className="about-core">
              <Layers size={42} />
              <strong>ProManage</strong>
              <span>ENTERPRISE WORKSPACE</span>
            </div>
            <div className="about-floating-card floating-one">
              <FolderKanban size={17} />
              <span>Projects</span>
            </div>
            <div className="about-floating-card floating-two">
              <Users size={17} />
              <span>Resources</span>
            </div>
            <div className="about-floating-card floating-three">
              <BarChart3 size={17} />
              <span>Analytics</span>
            </div>
          </div>
        </section>

        <section className="landing-cta-section">
          <div className="landing-cta-glow" />
          <div className="landing-section-label">
            <span /> START WITH PROMANAGE
          </div>
          <h2>
            Bring your enterprise
            <br />
            <span>work into focus.</span>
          </h2>
          <p>
            Create a more connected way to manage projects, people and
            performance.
          </p>
          <Link to="/signup" className="landing-primary-button">
            Get Started Today <ArrowRight size={17} />
          </Link>
        </section>
      </main>


<Footer
  brandName="ProManage"
  description="A unified enterprise workspace to manage projects, resources, teams and business performance."
  linkGroups={[
    {
      title: "Platform",
      links: [
        { label: "Platform Overview", href: "#platform" },
        { label: "Solutions", href: "#solutions" },
        { label: "Features", href: "#features" },
        { label: "About ProManage", href: "#about" },
      ],
    },
    {
      title: "Workspace",
      links: [
        { label: "Dashboard", href: "/dashboard" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Log In", href: "/login" },
        { label: "Sign Up", href: "/signup" },
        { label: "Forgot Password", href: "/forgot-password" },
      ],
    },
  ]}
  copyright="© 2026 ProManage. All rights reserved."
/>


    </div>
  );
}
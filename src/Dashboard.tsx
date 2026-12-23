
import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { Overview } from "./components/dashboard/Overview";
import { Projects } from "./pages/Projects";
import { Tasks } from "./pages/Tasks";
import { Team } from "./pages/Team";
import { Milestones } from "./pages/Milestones";
import { Resources } from "./pages/Resources";
import { Budget } from "./pages/Budget";
import { Reports } from "./pages/Reports";
import { FormSubmission } from "./pages/FormSubmission";
import { useTheme } from "./hooks/useTheme";
import "./App.css";

function Dashboard() {
  const [activePage, setActivePage] = useState("Overview");
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="main-content">
        <Topbar
          activePage={activePage}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={setActivePage}
        />

        <main className="page-content">
          {activePage === "Overview" && (
            <>
              <div className="welcome-section">
                <div>
                  <p className="welcome-label">WORKSPACE OVERVIEW</p>
                  <h2>Welcome back, Aisyah</h2>
                  <p className="welcome-description">
                    Here's what's happening across your projects today.
                  </p>
                </div>
              </div>
              <Overview />
            </>
          )}

          {activePage === "Projects" && <Projects />}
          {activePage === "Tasks" && <Tasks />}
          {activePage === "Team" && <Team />}
          {activePage === "Milestones" && <Milestones />}
          {activePage === "Resources" && <Resources />}
          {activePage === "Budget" && <Budget />}
          {activePage === "Reports" && <Reports />}
          {activePage === "Form Submission" && <FormSubmission />}

          {activePage !== "Overview" &&
            activePage !== "Projects" &&
            activePage !== "Tasks" &&
            activePage !== "Team" &&
            activePage !== "Milestones" &&
            activePage !== "Resources" &&
            activePage !== "Budget" &&
            activePage !== "Reports" &&
            activePage !== "Form Submission" && (
              <div className="content-placeholder">
                <h3>{activePage}</h3>
                <p>
                  Your {activePage.toLowerCase()} information will appear here.
                </p>
              </div>
            )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;

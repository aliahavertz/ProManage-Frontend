
import "./ProjectProgress.css";
import { CalendarDays, MoreHorizontal } from "lucide-react";

interface Project {
  name: string;
  category: string;
  progress: number;
  status: "On Track" | "At Risk" | "Delayed";
  deadline: string;
}

const projects: Project[] = [
  {
    name: "ERP Implementation",
    category: "Enterprise Solutions",
    progress: 75,
    status: "On Track",
    deadline: "Dec 15, 2026",
  },
  {
    name: "CRM Platform",
    category: "Software Engineering",
    progress: 55,
    status: "On Track",
    deadline: "Dec 22, 2026",
  },
  {
    name: "Cloud Infrastructure Migration",
    category: "IT Infrastructure",
    progress: 40,
    status: "At Risk",
    deadline: "Dec 10, 2026",
  },
  {
    name: "Enterprise Mobile Application",
    category: "Application Development",
    progress: 25,
    status: "Delayed",
    deadline: "Dec 30, 2026",
  },
];

export function ProjectProgress() {
  return (
    <section className="project-progress">
      <div className="section-header">
        <div>
          <h3>Project Progress</h3>
          <p>Track the progress of your ongoing projects.</p>
        </div>

        <button type="button" className="view-all-button">
          View all projects
        </button>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <div className="project-row" key={project.name}>
            <div className="project-information">
              <div>
                <h4>{project.name}</h4>
                <span>{project.category}</span>
              </div>

              <button
                type="button"
                className="project-menu-button"
                aria-label={`More options for ${project.name}`}
              >
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="project-progress-details">
              <div className="progress-track">
                <div
                  className={`progress-fill ${project.status.toLowerCase().replace(" ", "-")}`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              <strong>{project.progress}%</strong>
            </div>

            <div className="project-meta">
              <span
                className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}
              >
                {project.status}
              </span>

              <span className="project-deadline">
                <CalendarDays size={14} />
                {project.deadline}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


import { useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Plus,
  FolderKanban,
  Clock3,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  X,
  ArrowLeft,
  UserRound,
  Building2,
  Wallet,
} from "lucide-react";

import "./Projects.css";
import { Button } from "ui-components";
import { Label } from "ui-components";

interface Project {
  id: string;
  name: string;
  department: string;
  manager: string;
  progress: number;
  status: "On Track" | "At Risk" | "Delayed" | "Completed";
  startDate: string;
  dueDate: string;
  budget: string;
}

const initialProjects: Project[] = [
  {
    id: "PRJ-001",
    name: "ERP Implementation",
    department: "Enterprise Solutions",
    manager: "Aisyah Rahman",
    progress: 75,
    status: "On Track",
    startDate: "2026-09-01",
    dueDate: "2026-12-15",
    budget: "RM 450,000",
  },
  {
    id: "PRJ-002",
    name: "CRM Platform",
    department: "Software Engineering",
    manager: "Daniel Tan",
    progress: 55,
    status: "On Track",
    startDate: "2026-08-15",
    dueDate: "2026-12-22",
    budget: "RM 320,000",
  },
  {
    id: "PRJ-003",
    name: "Cloud Infrastructure Migration",
    department: "IT Infrastructure",
    manager: "Arjun Kumar",
    progress: 40,
    status: "At Risk",
    startDate: "2026-07-01",
    dueDate: "2026-12-10",
    budget: "RM 680,000",
  },
  {
    id: "PRJ-004",
    name: "Enterprise Mobile Application",
    department: "Application Development",
    manager: "Nur Iman Syafiqah",
    progress: 25,
    status: "Delayed",
    startDate: "2026-10-10",
    dueDate: "2026-12-30",
    budget: "RM 280,000",
  },
  {
    id: "PRJ-005",
    name: "Data Analytics Platform",
    department: "Business Intelligence",
    manager: "Vinod Kumar",
    progress: 100,
    status: "Completed",
    startDate: "2026-05-01",
    dueDate: "2026-09-30",
    budget: "RM 190,000",
  },
];

const initialForm = {
  name: "",
  department: "",
  manager: "",
  startDate: "",
  dueDate: "",
  budget: "",
};

export function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.id.toLowerCase().includes(search.toLowerCase()) ||
        project.manager.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const statusCounts = {
    total: projects.length,
    active: projects.filter((p) => p.status !== "Completed").length,
    completed: projects.filter((p) => p.status === "Completed").length,
    atRisk: projects.filter(
      (p) => p.status === "At Risk" || p.status === "Delayed"
    ).length,
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const handleCreateProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    if (formData.dueDate < formData.startDate) {
      setFormError("Due date cannot be earlier than the start date.");
      return;
    }

    const newProject: Project = {
      id: `PRJ-${String(
        Math.max(
          0,
          ...projects.map((project) =>
            Number(project.id.replace("PRJ-", ""))
          )
        ) + 1
      ).padStart(3, "0")}`,
      name: formData.name.trim(),
      department: formData.department.trim(),
      manager: formData.manager.trim(),
      progress: 0,
      status: "On Track",
      startDate: formData.startDate,
      dueDate: formData.dueDate,
      budget: `RM ${Number(formData.budget).toLocaleString("en-MY")}`,
    };

    setProjects((currentProjects) => [
      ...currentProjects,
      newProject,
    ]);

    setFormData(initialForm);
    setSearch("");
    setStatusFilter("All");
    setIsModalOpen(false);
  };

  // All hooks and functions are declared before this conditional.
  if (selectedProject) {
    return (
      <ProjectDetails
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <div className="projects-page">
      {/* Page Header */}
      <div className="projects-page-header">
        <div>
          <p className="page-eyebrow">PROJECT MANAGEMENT</p>
          <h2>Projects</h2>
          <p>
            Manage and monitor all projects across your organization.
          </p>
        </div>

        <Button
  type="button"
  className="create-project-button"
  onClick={() => {
    setFormError("");
    setIsModalOpen(true);
  }}
>
  <Plus size={18} />
  Create Project
</Button>
      </div>

      {/* Project Statistics */}
      <div className="project-stat-grid">
        <div className="project-stat-card">
          <div className="project-stat-icon purple">
            <FolderKanban size={20} />
          </div>
          <span>Total Projects</span>
          <strong>{statusCounts.total}</strong>
          <small>Across all departments</small>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon blue">
            <Clock3 size={20} />
          </div>
          <span>Active Projects</span>
          <strong>{statusCounts.active}</strong>
          <small>Currently in progress</small>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon green">
            <CheckCircle2 size={20} />
          </div>
          <span>Completed</span>
          <strong>{statusCounts.completed}</strong>
          <small>Successfully delivered</small>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon orange">
            <AlertCircle size={20} />
          </div>
          <span>At Risk / Delayed</span>
          <strong>{statusCounts.atRisk}</strong>
          <small>Require attention</small>
        </div>
      </div>

      {/* Projects Table */}
      <section className="projects-table-section">
        <div className="projects-table-heading">
          <div>
            <h3>All Projects</h3>
            <p>
              View and manage your organization's projects.
            </p>
          </div>

          <span>{filteredProjects.length} projects</span>
        </div>

        <div className="projects-toolbar">
          <div className="project-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search projects, ID or manager..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="project-status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="On Track">On Track</option>
            <option value="At Risk">At Risk</option>
            <option value="Delayed">Delayed</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="projects-table-wrapper">
          <table className="projects-table">
            <thead>
              <tr>
                <th>PROJECT</th>
                <th>PROJECT MANAGER</th>
                <th>PROGRESS</th>
                <th>STATUS</th>
                <th>DUE DATE</th>
                <th>BUDGET</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="clickable-project-row"
                  onClick={() => setSelectedProject(project)}
                >
                  <td>
                    <div className="project-name-cell">
                      <div className="project-table-icon">
                        <FolderKanban size={18} />
                      </div>

                      <div>
                        <strong>{project.name}</strong>
                        <span>
                          {project.id} · {project.department}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>{project.manager}</td>

                  <td>
                    <div className="table-progress">
                      <div className="table-progress-track">
                        <div
                          className="table-progress-fill"
                          style={{
                            width: `${project.progress}%`,
                          }}
                        />
                      </div>

                      <span>{project.progress}%</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`project-status ${project.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {project.status}
                    </span>
                  </td>

                  <td>
                    <div className="project-date">
                      <CalendarDays size={14} />
                      {formatDate(project.dueDate)}
                    </div>
                  </td>

                  <td className="project-budget">
                    {project.budget}
                  </td>
                </tr>
              ))}

              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={6} className="no-projects">
                    No projects found. Try another search or status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create Project Modal */}
      {isModalOpen && (
        <div
          className="project-modal-overlay"
          onClick={() => setIsModalOpen(false)}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <h3 id="project-modal-title">
                  Create New Project
                </h3>
                <p>
                  Enter the details to register a new project.
                </p>
              </div>

              <button
                type="button"
                className="project-modal-close"
                aria-label="Close modal"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateProject}>
            <div className="project-form-grid">
            <div className="project-form-field full-width">
              <Label htmlFor="project-name" size="sm" required>
               Project Name
              </Label>
              <input
                    id="project-name"
                    type="text"
                    placeholder="e.g. Enterprise Resource Planning"
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        name: event.target.value,
                      })
                    }
                    required
                  />
                </div>

                
<div className="project-form-field">
  <Label htmlFor="project-department" size="sm" required>
    Department
  </Label>
  <input
    id="project-department"
    type="text"
    placeholder="e.g. Software Engineering"
    value={formData.department}
    onChange={(event) =>
      setFormData({
        ...formData,
        department: event.target.value,
      })
    }
    required
  />
</div>

<div className="project-form-field">
  <Label htmlFor="project-manager" size="sm" required>
    Project Manager
  </Label>
  <input
    id="project-manager"
    type="text"
    placeholder="Enter manager's name"
    value={formData.manager}
    onChange={(event) =>
      setFormData({
        ...formData,
        manager: event.target.value,
      })
    }
    required
  />
</div>

<div className="project-form-field">
  <Label htmlFor="project-start-date" size="sm" required>
    Start Date
  </Label>
  <input
    id="project-start-date"
    type="date"
    value={formData.startDate}
    onChange={(event) =>
      setFormData({
        ...formData,
        startDate: event.target.value,
      })
    }
    required
  />
</div>

<div className="project-form-field">
  <Label htmlFor="project-due-date" size="sm" required>
    Due Date
  </Label>
  <input
    id="project-due-date"
    type="date"
    min={formData.startDate || undefined}
    value={formData.dueDate}
    onChange={(event) =>
      setFormData({
        ...formData,
        dueDate: event.target.value,
      })
    }
    required
  />
</div>

<div className="project-form-field full-width">
  <Label htmlFor="project-budget" size="sm" required>
    Project Budget (RM)
  </Label>
  <input
    id="project-budget"
    type="number"
    min="1"
    step="0.01"
    placeholder="e.g. 250000"
    value={formData.budget}
    onChange={(event) =>
      setFormData({
        ...formData,
        budget: event.target.value,
      })
    }
    required
  />
</div>
</div>

              {formError && (
                <p className="project-form-error">
                  {formError}
                </p>
              )}

              <div className="project-modal-actions">
                <button
                  type="button"
                  className="project-cancel-button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="project-save-button"
                >
                  <Plus size={17} />
                  Create Project
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

// ========================================
// PROJECT DETAILS COMPONENT
// ========================================

function ProjectDetails({
  project,
  onBack,
}: {
  project: Project;
  onBack: () => void;
}) {
  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="project-details-page">
      <button
        type="button"
        className="project-back-button"
        onClick={onBack}
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      <div className="project-details-header">
        <div className="project-details-title">
          <div className="project-details-icon">
            <FolderKanban size={25} />
          </div>

          <div>
            <p className="page-eyebrow">PROJECT DETAILS</p>
            <h2>{project.name}</h2>
            <span>
              {project.id} · {project.department}
            </span>
          </div>
        </div>

        <span
          className={`project-status ${project.status
            .toLowerCase()
            .replace(" ", "-")}`}
        >
          {project.status}
        </span>
      </div>

      <div className="project-details-grid">
        <section className="project-detail-card project-overview-card">
          <h3>Project Overview</h3>
          <p>General information about this project.</p>

          <div className="project-detail-information">
            <div>
              <UserRound size={18} />
              <span>Project Manager</span>
              <strong>{project.manager}</strong>
            </div>

            <div>
              <Building2 size={18} />
              <span>Department</span>
              <strong>{project.department}</strong>
            </div>

            <div>
              <CalendarDays size={18} />
              <span>Start Date</span>
              <strong>{formatDate(project.startDate)}</strong>
            </div>

            <div>
              <CalendarDays size={18} />
              <span>Due Date</span>
              <strong>{formatDate(project.dueDate)}</strong>
            </div>

            <div>
              <Wallet size={18} />
              <span>Project Budget</span>
              <strong>{project.budget}</strong>
            </div>
          </div>
        </section>

        <section className="project-detail-card">
          <h3>Project Progress</h3>
          <p>Current project completion status.</p>

          <div className="project-detail-progress">
            <strong>{project.progress}%</strong>
            <span>Completed</span>
          </div>

          <div className="table-progress-track project-detail-progress-track">
            <div
              className="table-progress-fill"
              style={{ width: `${project.progress}%` }}
            />
          </div>

          <div className="project-detail-status">
            <Clock3 size={17} />
            Current Status: <strong>{project.status}</strong>
          </div>
        </section>
      </div>
    </div>
  );
}

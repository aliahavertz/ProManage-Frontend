
import { useMemo, useState } from "react";
import {
  Search,
  Flag,
  CheckCircle2,
  Clock3,
  AlertCircle,
  CalendarDays,
  UserRound,
  ArrowLeft,
  FolderKanban,
  ChartNoAxesCombined,
  ChevronRight,
} from "lucide-react";
import "./Milestones.css";
import { MilestoneGantt } from "../components/dashboard/MilestoneGantt";
import { MilestoneProgressChart } from "../components/dashboard/MilestoneProgressChart";

type MilestoneStatus = "Completed" | "In Progress" | "Upcoming" | "Overdue";
type MilestoneView = "list" | "details" | "timeline";

interface Milestone {
  id: string;
  name: string;
  project: string;
  manager: string;
  dueDate: string;
  progress: number;
  status: MilestoneStatus;
}

const milestones: Milestone[] = [
  {
    id: "MIL-001",
    name: "Requirements Approval",
    project: "ERP Implementation",
    manager: "Aisyah Rahman",
    dueDate: "2026-11-20",
    progress: 100,
    status: "Completed",
  },
  {
    id: "MIL-002",
    name: "System Architecture Design",
    project: "CRM Platform",
    manager: "Daniel Tan",
    dueDate: "2026-12-05",
    progress: 80,
    status: "In Progress",
  },
  {
    id: "MIL-003",
    name: "Infrastructure Deployment",
    project: "Cloud Infrastructure Migration",
    manager: "Arjun Kumar",
    dueDate: "2026-12-10",
    progress: 60,
    status: "In Progress",
  },
  {
    id: "MIL-004",
    name: "User Acceptance Testing",
    project: "ERP Implementation",
    manager: "Aisyah Rahman",
    dueDate: "2026-12-15",
    progress: 0,
    status: "Upcoming",
  },
  {
    id: "MIL-005",
    name: "Mobile Application Launch",
    project: "Enterprise Mobile Application",
    manager: "Nur Iman Syafiqah",
    dueDate: "2026-11-28",
    progress: 30,
    status: "Overdue",
  },
  {
    id: "MIL-006",
    name: "Analytics Dashboard Release",
    project: "Data Analytics Platform",
    manager: "Vinod Kumar",
    dueDate: "2026-12-22",
    progress: 0,
    status: "Upcoming",
  },
  {
    id: "MIL-007",
    name: "Final Project Handover",
    project: "CRM Platform",
    manager: "Daniel Tan",
    dueDate: "2026-12-30",
    progress: 0,
    status: "Upcoming",
  },
];

export function Milestones() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMilestone, setSelectedMilestone] =
    useState<Milestone | null>(null);
  const [currentView, setCurrentView] = useState<MilestoneView>("list");

  const filteredMilestones = useMemo(() => {
    return milestones.filter((milestone) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        milestone.name.toLowerCase().includes(searchValue) ||
        milestone.project.toLowerCase().includes(searchValue) ||
        milestone.manager.toLowerCase().includes(searchValue) ||
        milestone.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || milestone.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const completed = milestones.filter(
    (milestone) => milestone.status === "Completed"
  ).length;

  const inProgress = milestones.filter(
    (milestone) => milestone.status === "In Progress"
  ).length;

  const overdue = milestones.filter(
    (milestone) => milestone.status === "Overdue"
  ).length;

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const openDetails = (milestone: Milestone) => {
    setSelectedMilestone(milestone);
    setCurrentView("details");
  };

  const goBackToList = () => {
    setCurrentView("list");
    setSelectedMilestone(null);
  };

  const goToTimeline = () => {
    setCurrentView("timeline");
  };

  const goBackToDetails = () => {
    setCurrentView("details");
  };

  // MILESTONE DETAILS VIEW
  if (currentView === "details" && selectedMilestone) {
    return (
      <div className="milestones-page milestone-details-page">
        <button
          className="milestone-back-button"
          type="button"
          onClick={goBackToList}
        >
          <ArrowLeft size={17} />
          Back to All Milestones
        </button>

        <div className="milestone-details-header">
          <div className="milestone-details-title">
            <div className="milestone-details-icon">
              <Flag size={25} />
            </div>

            <div>
              <p className="page-eyebrow">MILESTONE DETAILS</p>
              <h2>{selectedMilestone.name}</h2>
              <span>{selectedMilestone.id}</span>
            </div>
          </div>

          <span
            className={`milestone-status ${selectedMilestone.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {selectedMilestone.status}
          </span>
        </div>

        <div className="milestone-details-grid">
          <section className="milestone-detail-card">
            <h3>Milestone Overview</h3>
            <p>General information about this milestone.</p>

            <div className="milestone-detail-information">
              <div>
                <FolderKanban size={19} />
                <span>Associated Project</span>
                <strong>{selectedMilestone.project}</strong>
              </div>

              <div>
                <UserRound size={19} />
                <span>Project Manager</span>
                <strong>{selectedMilestone.manager}</strong>
              </div>

              <div>
                <CalendarDays size={19} />
                <span>Due Date</span>
                <strong>{formatDate(selectedMilestone.dueDate)}</strong>
              </div>

              <div>
                <Flag size={19} />
                <span>Milestone ID</span>
                <strong>{selectedMilestone.id}</strong>
              </div>
            </div>
          </section>

          <section className="milestone-detail-card">
            <h3>Milestone Progress</h3>
            <p>Current completion status.</p>

            <div className="milestone-detail-progress">
              <strong>{selectedMilestone.progress}%</strong>
              <span>Completed</span>
            </div>

            <div className="milestone-detail-progress-track">
              <div
                className="milestone-detail-progress-fill"
                style={{ width: `${selectedMilestone.progress}%` }}
              />
            </div>

            <div className="milestone-detail-status">
              <Clock3 size={17} />
              Current Status:
              <strong>{selectedMilestone.status}</strong>
            </div>
          </section>
        </div>

        <div className="milestone-details-actions">
          <div>
            <h3>Project Timeline</h3>
            <p>
              View the schedule and milestones associated with this project.
            </p>
          </div>

          <button
            type="button"
            className="milestone-timeline-button"
            onClick={goToTimeline}
          >
            <ChartNoAxesCombined size={17} />
            View Project Timeline
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // PROJECT TIMELINE VIEW
  if (currentView === "timeline" && selectedMilestone) {
    return (
      <div className="milestones-page milestone-timeline-page">
        <button
          className="milestone-back-button"
          type="button"
          onClick={goBackToDetails}
        >
          <ArrowLeft size={17} />
          Back to Milestone Details
        </button>

        <div className="milestone-timeline-title">
          <p className="page-eyebrow">PROJECT TRACKING</p>
          <h2>{selectedMilestone.project}</h2>
          <p>Project schedule and milestone timeline.</p>
        </div>

        <MilestoneGantt projectName={selectedMilestone.project} />
      </div>
    );
  }

  // ALL MILESTONES VIEW
  return (
    <div className="milestones-page">
      <div className="milestones-page-header">
        <div>
          <p className="page-eyebrow">PROJECT TRACKING</p>
          <h2>Milestones</h2>
          <p>Track important project goals, deadlines and deliverables.</p>
        </div>
      </div>

      {/* MILESTONE STATISTICS */}
      <div className="milestone-stat-grid">
        <div className="milestone-stat-card">
          <div className="milestone-stat-icon total">
            <Flag size={20} />
          </div>
          <span>Total Milestones</span>
          <strong>{milestones.length}</strong>
        </div>

        <div className="milestone-stat-card">
          <div className="milestone-stat-icon completed">
            <CheckCircle2 size={20} />
          </div>
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>

        <div className="milestone-stat-card">
          <div className="milestone-stat-icon progress">
            <Clock3 size={20} />
          </div>
          <span>In Progress</span>
          <strong>{inProgress}</strong>
        </div>

        <div className="milestone-stat-card">
          <div className="milestone-stat-icon overdue">
            <AlertCircle size={20} />
          </div>
          <span>Overdue</span>
          <strong>{overdue}</strong>
        </div>
      </div>

      {/* MILESTONE COMPLETION CHART */}
      <MilestoneProgressChart milestones={milestones} />

      {/* ALL MILESTONES TABLE */}
      <section className="milestones-table-section">
        <div className="milestones-table-heading">
          <div>
            <h3>All Milestones</h3>
            <p>Monitor project milestones and their completion progress.</p>
          </div>

          <span className="milestone-count">
            {filteredMilestones.length} milestones
          </span>
        </div>

        <div className="milestones-toolbar">
          <div className="milestone-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search milestone, project or manager..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by milestone status"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        <div className="milestones-table-wrapper">
          <table className="milestones-table">
            <thead>
              <tr>
                <th>Milestone</th>
                <th>Project</th>
                <th>Project Manager</th>
                <th>Due Date</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredMilestones.map((milestone) => (
                <tr
                  key={milestone.id}
                  className="clickable-milestone-row"
                  onClick={() => openDetails(milestone)}
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openDetails(milestone);
                    }
                  }}
                  aria-label={`View details for ${milestone.name}`}
                >
                  <td>
                    <div className="milestone-name-cell">
                      <strong>{milestone.name}</strong>
                      <span>{milestone.id}</span>
                    </div>
                  </td>

                  <td>{milestone.project}</td>

                  <td>
                    <div className="milestone-manager">
                      <UserRound size={15} />
                      {milestone.manager}
                    </div>
                  </td>

                  <td>
                    <div className="milestone-date">
                      <CalendarDays size={15} />
                      {formatDate(milestone.dueDate)}
                    </div>
                  </td>

                  <td>
                    <div className="milestone-progress">
                      <div className="milestone-progress-track">
                        <div
                          className="milestone-progress-fill"
                          style={{ width: `${milestone.progress}%` }}
                        />
                      </div>
                      <span>{milestone.progress}%</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`milestone-status ${milestone.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {milestone.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredMilestones.length === 0 && (
                <tr>
                  <td colSpan={6} className="milestones-empty-state">
                    No milestones found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

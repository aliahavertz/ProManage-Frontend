
import "./MilestoneGantt.css";

type MilestoneStatus =
  | "Completed"
  | "In Progress"
  | "Upcoming"
  | "Overdue";

interface ProjectTimeline {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

interface MilestonePoint {
  id: string;
  projectId: string;
  name: string;
  dueDate: string;
  status: MilestoneStatus;
}

interface MilestoneGanttProps {
  projectName: string;
}

const projects: ProjectTimeline[] = [
  {
    id: "PRJ-001",
    name: "ERP Implementation",
    startDate: "2026-09-01",
    endDate: "2026-12-15",
  },
  {
    id: "PRJ-002",
    name: "CRM Platform",
    startDate: "2026-08-15",
    endDate: "2026-12-22",
  },
  {
    id: "PRJ-003",
    name: "Cloud Infrastructure Migration",
    startDate: "2026-07-01",
    endDate: "2026-12-10",
  },
  {
    id: "PRJ-004",
    name: "Enterprise Mobile Application",
    startDate: "2026-10-10",
    endDate: "2026-12-30",
  },
];

const milestonePoints: MilestonePoint[] = [
  {
    id: "MIL-001",
    projectId: "PRJ-001",
    name: "Requirements Approval",
    dueDate: "2026-11-20",
    status: "Completed",
  },
  {
    id: "MIL-002",
    projectId: "PRJ-002",
    name: "System Architecture Design",
    dueDate: "2026-12-05",
    status: "In Progress",
  },
  {
    id: "MIL-003",
    projectId: "PRJ-003",
    name: "Infrastructure Deployment",
    dueDate: "2026-12-10",
    status: "In Progress",
  },
  {
    id: "MIL-004",
    projectId: "PRJ-001",
    name: "User Acceptance Testing",
    dueDate: "2026-12-15",
    status: "Upcoming",
  },
  {
    id: "MIL-005",
    projectId: "PRJ-004",
    name: "Mobile Application Launch",
    dueDate: "2026-11-28",
    status: "Overdue",
  },
  {
    id: "MIL-007",
    projectId: "PRJ-002",
    name: "Final Project Handover",
    dueDate: "2026-12-30",
    status: "Upcoming",
  },
];

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const timelineStart = new Date("2026-07-01T00:00:00").getTime();
const timelineEnd = new Date("2027-01-01T00:00:00").getTime();
const timelineDuration = timelineEnd - timelineStart;

function getPosition(date: string) {
  const timestamp = new Date(`${date}T00:00:00`).getTime();

  return ((timestamp - timelineStart) / timelineDuration) * 100;
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function MilestoneGantt({
  projectName,
}: MilestoneGanttProps) {
  const selectedProject = projects.find(
    (project) => project.name === projectName
  );

  if (!selectedProject) {
    return (
      <section className="milestone-gantt-section">
        <p>Project timeline not found.</p>
      </section>
    );
  }

  const selectedMilestones = milestonePoints
    .filter((milestone) => milestone.projectId === selectedProject.id)
    .sort(
      (a, b) =>
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    );

  const start = getPosition(selectedProject.startDate);
  const end = getPosition(selectedProject.endDate);

  return (
    <section className="milestone-gantt-section">
      <div className="milestone-gantt-heading">
        <div>
          <h3>Project Timeline</h3>
          <p>
            Schedule and milestone deadlines for {selectedProject.name}.
          </p>
        </div>

        <span className="gantt-period">Jul – Dec 2026</span>
      </div>

      <div className="gantt-legend">
        <span><i className="gantt-dot completed" />Completed</span>
        <span><i className="gantt-dot in-progress" />In Progress</span>
        <span><i className="gantt-dot upcoming" />Upcoming</span>
        <span><i className="gantt-dot overdue" />Overdue</span>
      </div>

      <div className="gantt-scroll">
        <div className="gantt-layout">
          <div className="gantt-project-column">
            <div className="gantt-column-heading">PROJECT</div>

            <div className="gantt-project-name">
              <strong>{selectedProject.name}</strong>
              <span>{selectedProject.id}</span>
            </div>
          </div>

          <div className="gantt-timeline-column">
            <div className="gantt-month-header">
              {months.map((month) => (
                <div className="gantt-month" key={month}>
                  {month}
                </div>
              ))}
            </div>

            <div className="gantt-row">
              {months.map((month) => (
                <div className="gantt-month-grid" key={month} />
              ))}

              <div
                className="gantt-project-bar"
                style={{
                  left: `${start}%`,
                  width: `${end - start}%`,
                }}
                title={`${formatDate(selectedProject.startDate)} – ${formatDate(selectedProject.endDate)}`}
              />

              {selectedMilestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`gantt-milestone-marker ${milestone.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                  style={{
                    left: `${getPosition(milestone.dueDate)}%`,
                  }}
                  title={`${milestone.name} · ${formatDate(milestone.dueDate)} · ${milestone.status}`}
                >
                  <span className="gantt-marker-dot" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="gantt-footer">
        <span>
          Start: {formatDate(selectedProject.startDate)}
        </span>
        <span>
          End: {formatDate(selectedProject.endDate)}
        </span>
      </div>

      <div className="gantt-milestone-list">
        <h4>Project Milestones ({selectedMilestones.length})</h4>

        {selectedMilestones.length === 0 ? (
          <p>No milestones have been added to this project yet.</p>
        ) : (
          selectedMilestones.map((milestone) => (
            <div className="gantt-milestone-item" key={milestone.id}>
              <div>
                <strong>{milestone.name}</strong>
                <span>{milestone.id} · {formatDate(milestone.dueDate)}</span>
              </div>

              <span
                className={`milestone-status ${milestone.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {milestone.status}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

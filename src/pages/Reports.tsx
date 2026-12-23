
import { useMemo, useState } from "react";
import {
  FolderKanban,
  CheckCircle2,
  Users,
  Wallet,
  TrendingUp,
  TrendingDown,
  Download,
} from "lucide-react";
import "./Reports.css";

type ReportPeriod = "This Month" | "Last 3 Months" | "This Year";

const projectPerformance = [
  { name: "ERP Implementation", department: "Enterprise Solutions", progress: 75, status: "On Track" },
  { name: "CRM Platform", department: "Software Engineering", progress: 55, status: "On Track" },
  { name: "Cloud Infrastructure Migration", department: "IT Infrastructure", progress: 40, status: "At Risk" },
  { name: "Enterprise Mobile Application", department: "Application Development", progress: 25, status: "Delayed" },
  { name: "Data Analytics Platform", department: "Business Intelligence", progress: 85, status: "On Track" },
];

const taskPerformance = [
  { label: "Completed", value: 42, percentage: 49 },
  { label: "In Progress", value: 28, percentage: 33 },
  { label: "To Do", value: 12, percentage: 14 },
  { label: "Overdue", value: 4, percentage: 4 },
];

const resourcePerformance = [
  { department: "Software Engineering", allocation: 85, members: 12 },
  { department: "IT Infrastructure", allocation: 72, members: 8 },
  { department: "Project Management", allocation: 68, members: 6 },
  { department: "Product Design", allocation: 55, members: 5 },
  { department: "Business Intelligence", allocation: 78, members: 7 },
];

const budgetPerformance = [
  { month: "Jul", budget: 1.2, spent: 0.8 },
  { month: "Aug", budget: 1.5, spent: 1.1 },
  { month: "Sep", budget: 1.8, spent: 1.3 },
  { month: "Oct", budget: 2.0, spent: 1.6 },
  { month: "Nov", budget: 2.2, spent: 1.8 },
  { month: "Dec", budget: 2.5, spent: 2.1 },
];

const reportSummaries: Record<
  ReportPeriod,
  {
    completedTasks: number;
    projectCompletion: number;
    resourceUtilization: number;
    budgetUtilization: number;
  }
> = {
  "This Month": {
    completedTasks: 42,
    projectCompletion: 56,
    resourceUtilization: 72,
    budgetUtilization: 68,
  },
  "Last 3 Months": {
    completedTasks: 118,
    projectCompletion: 61,
    resourceUtilization: 76,
    budgetUtilization: 74,
  },
  "This Year": {
    completedTasks: 486,
    projectCompletion: 68,
    resourceUtilization: 79,
    budgetUtilization: 82,
  },
};

export function Reports() {
  const [period, setPeriod] = useState<ReportPeriod>("This Month");

  const summary = reportSummaries[period];

  const totalTasks = useMemo(
    () => taskPerformance.reduce((total, task) => total + task.value, 0),
    []
  );

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-MY", {
      style: "currency",
      currency: "MYR",
      maximumFractionDigits: 0,
    }).format(amount);

  const exportReport = () => {
    const rows = [
      ["Report", "Metric", "Value"],
      ["Project Performance", "Total Projects", projectPerformance.length],
      ["Project Performance", "Average Progress", `${summary.projectCompletion}%`],
      ["Task Performance", "Total Tasks", totalTasks],
      ["Task Performance", "Completed Tasks", summary.completedTasks],
      ["Resource Utilization", "Average Allocation", `${summary.resourceUtilization}%`],
      ["Budget Performance", "Budget Utilization", `${summary.budgetUtilization}%`],
      ...projectPerformance.map((project) => [
        "Project Details",
        project.name,
        `${project.progress}%`,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "promanage-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <div>
          <p className="report-eyebrow">ANALYTICS & INSIGHTS</p>
          <h2>Reports & Analytics</h2>
          <p>
            Monitor project performance, task progress, resource allocation
            and financial health.
          </p>
        </div>

        <div className="report-actions">
          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value as ReportPeriod)
            }
          >
            <option value="This Month">This Month</option>
            <option value="Last 3 Months">Last 3 Months</option>
            <option value="This Year">This Year</option>
          </select>

          <button type="button" onClick={exportReport}>
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="report-stat-grid">
        <div className="report-stat-card">
          <div className="report-stat-top">
            <div className="report-stat-icon purple">
              <FolderKanban size={20} />
            </div>
            <span className="report-trend positive">
              <TrendingUp size={13} /> 12%
            </span>
          </div>
          <span>Total Projects</span>
          <strong>24</strong>
          <p>Across all departments</p>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-top">
            <div className="report-stat-icon green">
              <CheckCircle2 size={20} />
            </div>
            <span className="report-trend positive">
              <TrendingUp size={13} /> 8%
            </span>
          </div>
          <span>Completed Tasks</span>
          <strong>{summary.completedTasks}</strong>
          <p>For selected reporting period</p>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-top">
            <div className="report-stat-icon blue">
              <Users size={20} />
            </div>
            <span className="report-trend positive">
              <TrendingUp size={13} /> 6%
            </span>
          </div>
          <span>Resource Utilization</span>
          <strong>{summary.resourceUtilization}%</strong>
          <p>Average team allocation</p>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-top">
            <div className="report-stat-icon orange">
              <Wallet size={20} />
            </div>
            <span className="report-trend negative">
              <TrendingDown size={13} /> 3%
            </span>
          </div>
          <span>Budget Utilization</span>
          <strong>{summary.budgetUtilization}%</strong>
          <p>Overall spending rate</p>
        </div>
      </div>

      <div className="reports-chart-grid">
        <section className="report-card project-performance-card">
          <div className="report-card-heading">
            <div>
              <h3>Project Performance</h3>
              <p>Completion progress across active projects.</p>
            </div>
            <span className="report-card-label">Project progress</span>
          </div>

          <div className="project-performance-list">
            {projectPerformance.map((project) => (
              <div className="project-performance-item" key={project.name}>
                <div className="project-performance-info">
                  <div>
                    <strong>{project.name}</strong>
                    <span>{project.department}</span>
                  </div>
                  <strong>{project.progress}%</strong>
                </div>

                <div className="report-progress-track">
                  <div
                    className="report-progress-fill"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                <span
                  className={`report-project-status status-${project.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="report-card task-performance-card">
          <div className="report-card-heading">
            <div>
              <h3>Task Performance</h3>
              <p>Distribution of tasks by status.</p>
            </div>
            <span className="report-card-label">Task overview</span>
          </div>

          <div className="task-total">
            <strong>{totalTasks}</strong>
            <span>Total Tasks</span>
          </div>

          <div className="task-distribution-list">
            {taskPerformance.map((task) => (
              <div className="task-distribution-item" key={task.label}>
                <div className="task-distribution-heading">
                  <span>{task.label}</span>
                  <strong>{task.value}</strong>
                </div>

                <div className="report-progress-track">
                  <div
                    className={`task-progress-fill task-${task.label
                      .toLowerCase()
                      .replace(" ", "-")}`}
                    style={{ width: `${task.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="report-card budget-performance-card">
        <div className="report-card-heading">
          <div>
            <h3>Budget Performance</h3>
            <p>Monthly budget allocation compared with actual spending.</p>
          </div>
          <span className="report-card-label">RM Millions</span>
        </div>

        <div className="budget-chart-legend">
          <span><i className="legend-budget" /> Planned Budget</span>
          <span><i className="legend-spent" /> Actual Spending</span>
        </div>

        <div className="budget-chart">
          {budgetPerformance.map((item) => (
            <div className="budget-chart-column" key={item.month}>
              <div className="budget-chart-bars">
                <div
                  className="budget-chart-bar planned"
                  style={{ height: `${(item.budget / 2.5) * 100}%` }}
                  title={`Planned: RM ${item.budget}M`}
                />
                <div
                  className="budget-chart-bar spent"
                  style={{ height: `${(item.spent / 2.5) * 100}%` }}
                  title={`Spent: RM ${item.spent}M`}
                />
              </div>
              <span>{item.month}</span>
            </div>
          ))}
        </div>

        <div className="budget-chart-summary">
          <div>
            <span>Latest planned budget</span>
            <strong>{formatCurrency(2500000)}</strong>
          </div>
          <div>
            <span>Latest actual spending</span>
            <strong>{formatCurrency(2100000)}</strong>
          </div>
          <div>
            <span>Project completion average</span>
            <strong>{summary.projectCompletion}%</strong>
          </div>
        </div>
      </section>

      <section className="report-card resource-performance-card">
        <div className="report-card-heading">
          <div>
            <h3>Resource Utilization</h3>
            <p>Team allocation by department.</p>
          </div>
          <span className="report-card-label">Department overview</span>
        </div>

        <div className="resource-performance-list">
          {resourcePerformance.map((resource) => (
            <div className="resource-performance-item" key={resource.department}>
              <div className="resource-performance-info">
                <div>
                  <strong>{resource.department}</strong>
                  <span>{resource.members} team members</span>
                </div>
                <strong>{resource.allocation}%</strong>
              </div>

              <div className="report-progress-track">
                <div
                  className="resource-performance-fill"
                  style={{ width: `${resource.allocation}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

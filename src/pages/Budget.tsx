
import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  Receipt,
  PiggyBank,
  Search,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import "./Budget.css";

type BudgetStatus = "On Track" | "At Risk" | "Over Budget";

interface ProjectBudget {
  id: string;
  name: string;
  department: string;
  manager: string;
  totalBudget: number;
  allocated: number;
  spent: number;
  status: BudgetStatus;
}

const initialBudgets: ProjectBudget[] = [
  {
    id: "PRJ-001",
    name: "ERP Implementation",
    department: "Enterprise Solutions",
    manager: "Aisyah Rahman",
    totalBudget: 2500000,
    allocated: 2200000,
    spent: 1500000,
    status: "On Track",
  },
  {
    id: "PRJ-002",
    name: "CRM Platform",
    department: "Software Engineering",
    manager: "Daniel Tan",
    totalBudget: 1800000,
    allocated: 1600000,
    spent: 1250000,
    status: "On Track",
  },
  {
    id: "PRJ-003",
    name: "Cloud Infrastructure Migration",
    department: "IT Infrastructure",
    manager: "Arjun Kumar",
    totalBudget: 3200000,
    allocated: 3000000,
    spent: 2700000,
    status: "At Risk",
  },
  {
    id: "PRJ-004",
    name: "Enterprise Mobile Application",
    department: "Application Development",
    manager: "Nur Iman Syafiqah",
    totalBudget: 1200000,
    allocated: 1100000,
    spent: 1250000,
    status: "Over Budget",
  },
  {
    id: "PRJ-005",
    name: "Data Analytics Platform",
    department: "Business Intelligence",
    manager: "Vinod Kumar",
    totalBudget: 950000,
    allocated: 800000,
    spent: 420000,
    status: "On Track",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 0,
  }).format(amount);

export function Budget() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedBudget, setSelectedBudget] =
    useState<ProjectBudget | null>(null);

  const totalBudget = budgets.reduce(
    (total, project) => total + project.totalBudget,
    0
  );

  const totalAllocated = budgets.reduce(
    (total, project) => total + project.allocated,
    0
  );

  const totalSpent = budgets.reduce(
    (total, project) => total + project.spent,
    0
  );

  const remainingBudget = totalBudget - totalSpent;

  const utilization = totalBudget
    ? Math.round((totalSpent / totalBudget) * 100)
    : 0;

  const filteredBudgets = useMemo(() => {
    return budgets.filter((project) => {
      const searchMatch = [
        project.id,
        project.name,
        project.department,
        project.manager,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const statusMatch =
        statusFilter === "All Statuses" ||
        project.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [budgets, searchTerm, statusFilter]);

  const updateBudgetStatus = (
    projectId: string,
    newStatus: BudgetStatus
  ) => {
    setBudgets((currentBudgets) =>
      currentBudgets.map((project) =>
        project.id === projectId
          ? { ...project, status: newStatus }
          : project
      )
    );

    setSelectedBudget((current) =>
      current?.id === projectId
        ? { ...current, status: newStatus }
        : current
    );
  };

  const getSpentPercentage = (project: ProjectBudget) =>
    project.totalBudget > 0
      ? Math.round((project.spent / project.totalBudget) * 100)
      : 0;

  if (selectedBudget) {
    const currentBudget = budgets.find(
      (project) => project.id === selectedBudget.id
    )!;

    const spentPercentage = getSpentPercentage(currentBudget);
    const remaining = currentBudget.totalBudget - currentBudget.spent;

    return (
      <div className="budget-details-page">
        <button
          className="budget-back-button"
          onClick={() => setSelectedBudget(null)}
        >
          <ArrowLeft size={16} />
          Back to Budget
        </button>

        <div className="budget-details-heading">
          <div>
            <p className="budget-eyebrow">PROJECT BUDGET DETAILS</p>
            <h2>{currentBudget.name}</h2>
            <p>{currentBudget.id} · {currentBudget.department}</p>
          </div>

          <span
            className={`budget-status status-${currentBudget.status
              .toLowerCase()
              .replaceAll(" ", "-")}`}
          >
            {currentBudget.status}
          </span>
        </div>

        <div className="budget-detail-stats">
          <div>
            <span>Total Budget</span>
            <strong>{formatCurrency(currentBudget.totalBudget)}</strong>
          </div>
          <div>
            <span>Allocated Budget</span>
            <strong>{formatCurrency(currentBudget.allocated)}</strong>
          </div>
          <div>
            <span>Actual Spending</span>
            <strong>{formatCurrency(currentBudget.spent)}</strong>
          </div>
          <div>
            <span>Remaining Budget</span>
            <strong>{formatCurrency(remaining)}</strong>
          </div>
        </div>

        <section className="budget-detail-card">
          <h3>Budget Utilization</h3>
          <div className="budget-detail-progress-heading">
            <span>Spending against total budget</span>
            <strong>{spentPercentage}%</strong>
          </div>

          <div className="budget-progress-track">
            <div
              className={`budget-progress-fill ${spentPercentage > 100 ? "over-budget" : ""}`}
              style={{ width: `${Math.min(spentPercentage, 100)}%` }}
            />
          </div>

          <div className="budget-progress-labels">
            <span>Spent: {formatCurrency(currentBudget.spent)}</span>
            <span>Budget: {formatCurrency(currentBudget.totalBudget)}</span>
          </div>
        </section>

        <section className="budget-detail-card">
          <h3>Project Information</h3>

          <div className="budget-information-grid">
            <div>
              <span>Project Manager</span>
              <strong>{currentBudget.manager}</strong>
            </div>
            <div>
              <span>Department</span>
              <strong>{currentBudget.department}</strong>
            </div>
            <div>
              <span>Budget Status</span>
              <select
                value={currentBudget.status}
                onChange={(event) =>
                  updateBudgetStatus(
                    currentBudget.id,
                    event.target.value as BudgetStatus
                  )
                }
              >
                <option value="On Track">On Track</option>
                <option value="At Risk">At Risk</option>
                <option value="Over Budget">Over Budget</option>
              </select>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="budget-page">
      <div className="budget-heading">
        <div>
          <p className="budget-eyebrow">FINANCIAL MANAGEMENT</p>
          <h2>Budget Overview</h2>
          <p>Monitor project budgets, spending and financial performance.</p>
        </div>
      </div>

      <div className="budget-stat-grid">
        <div className="budget-stat-card">
          <div className="budget-stat-icon purple">
            <Wallet size={20} />
          </div>
          <span>Total Budget</span>
          <strong>{formatCurrency(totalBudget)}</strong>
          <p>Combined project budgets</p>
        </div>

        <div className="budget-stat-card">
          <div className="budget-stat-icon blue">
            <TrendingUp size={20} />
          </div>
          <span>Allocated Budget</span>
          <strong>{formatCurrency(totalAllocated)}</strong>
          <p>Funds assigned to projects</p>
        </div>

        <div className="budget-stat-card">
          <div className="budget-stat-icon orange">
            <Receipt size={20} />
          </div>
          <span>Actual Spending</span>
          <strong>{formatCurrency(totalSpent)}</strong>
          <p>Recorded project expenses</p>
        </div>

        <div className="budget-stat-card">
          <div className="budget-stat-icon green">
            <PiggyBank size={20} />
          </div>
          <span>Remaining Budget</span>
          <strong>{formatCurrency(remainingBudget)}</strong>
          <p>Budget not yet spent</p>
        </div>
      </div>

      <section className="budget-utilization-card">
        <div className="budget-utilization-heading">
          <div>
            <h3>Overall Budget Utilization</h3>
            <p>Combined spending across all registered projects.</p>
          </div>
          <strong>{utilization}%</strong>
        </div>

        <div className="budget-progress-track">
          <div
            className="budget-progress-fill"
            style={{ width: `${Math.min(utilization, 100)}%` }}
          />
        </div>

        <div className="budget-progress-labels">
          <span>Spent: {formatCurrency(totalSpent)}</span>
          <span>Total: {formatCurrency(totalBudget)}</span>
        </div>
      </section>

      <section className="budget-table-section">
        <div className="budget-table-heading">
          <div>
            <h3>Project Budget Directory</h3>
            <p>Review financial allocations and spending by project.</p>
          </div>
          <span className="budget-count">
            {filteredBudgets.length} projects
          </span>
        </div>

        <div className="budget-toolbar">
          <div className="budget-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search project, manager or ID..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="budget-filter">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All Statuses">All Statuses</option>
              <option value="On Track">On Track</option>
              <option value="At Risk">At Risk</option>
              <option value="Over Budget">Over Budget</option>
            </select>
            <ChevronDown size={15} />
          </div>
        </div>

        <div className="budget-table-wrapper">
          <table className="budget-table">
            <thead>
              <tr>
                <th>PROJECT</th>
                <th>PROJECT MANAGER</th>
                <th>TOTAL BUDGET</th>
                <th>SPENT</th>
                <th>UTILIZATION</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredBudgets.map((project) => {
                const percentage = getSpentPercentage(project);

                return (
                  <tr
                    key={project.id}
                    onClick={() => setSelectedBudget(project)}
                  >
                    <td>
                      <div className="budget-project-cell">
                        <strong>{project.name}</strong>
                        <span>{project.id} · {project.department}</span>
                      </div>
                    </td>

                    <td>{project.manager}</td>
                    <td>{formatCurrency(project.totalBudget)}</td>
                    <td>{formatCurrency(project.spent)}</td>

                    <td>
                      <div className="budget-utilization-cell">
                        <strong>{percentage}%</strong>
                        <div className="budget-small-track">
                          <div
                            className={percentage > 100 ? "over-budget" : ""}
                            style={{
                              width: `${Math.min(percentage, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`budget-status status-${project.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {project.status}
                      </span>
                    </td>

                    <td>
                      <span className="budget-view-link">View →</span>
                    </td>
                  </tr>
                );
              })}

              {filteredBudgets.length === 0 && (
                <tr>
                  <td colSpan={7} className="budget-empty">
                    No projects found. Try changing your search or filter.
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

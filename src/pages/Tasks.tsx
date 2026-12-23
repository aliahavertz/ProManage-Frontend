
import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  Clock3,
  CircleAlert,
  ListTodo,
  CalendarDays,
  UserRound,
} from "lucide-react";
import "./Tasks.css";
import { Select, Checkbox } from "ui-components";

type TaskStatus = "To Do" | "In Progress" | "Completed";
type TaskPriority = "Low" | "Medium" | "High";

interface Task {
  id: string;
  title: string;
  project: string;
  assignee: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
}

const initialTasks: Task[] = [
  {
    id: "TSK-001",
    title: "Finalize system requirements",
    project: "ERP Implementation",
    assignee: "Aisyah Rahman",
    dueDate: "2026-12-08",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "TSK-002",
    title: "Design database architecture",
    project: "CRM Platform",
    assignee: "Daniel Tan",
    dueDate: "2026-12-10",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "TSK-003",
    title: "Configure cloud infrastructure",
    project: "Cloud Infrastructure Migration",
    assignee: "Arjun Kumar",
    dueDate: "2026-12-12",
    priority: "Medium",
    status: "To Do",
  },
  {
    id: "TSK-004",
    title: "Develop authentication module",
    project: "Enterprise Mobile Application",
    assignee: "Nur Iman Syafiqah",
    dueDate: "2026-12-15",
    priority: "High",
    status: "In Progress",
  },
  {
    id: "TSK-005",
    title: "Prepare project documentation",
    project: "ERP Implementation",
    assignee: "Vinod Kumar",
    dueDate: "2026-12-05",
    priority: "Low",
    status: "Completed",
  },
  {
    id: "TSK-006",
    title: "Conduct user acceptance testing",
    project: "CRM Platform",
    assignee: "Aisyah Rahman",
    dueDate: "2026-12-18",
    priority: "Medium",
    status: "To Do",
  },
  {
    id: "TSK-007",
    title: "Review application interface",
    project: "Enterprise Mobile Application",
    assignee: "Nur Iman Syafiqah",
    dueDate: "2026-12-20",
    priority: "Low",
    status: "Completed",
  },
];

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.project.toLowerCase().includes(search.toLowerCase()) ||
        task.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const toggleTaskSelection = (taskId: string, checked: boolean) => {
    setSelectedTasks((current) =>
      checked
        ? current.includes(taskId)
          ? current
          : [...current, taskId]
        : current.filter((id) => id !== taskId)
    );
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="tasks-page">
      <div className="tasks-page-header">
        <div>
          <p className="page-eyebrow">WORK MANAGEMENT</p>
          <h2>Tasks</h2>
          <p>Manage and track tasks across your organization.</p>
        </div>
      </div>

      <div className="task-stat-grid">
        <div className="task-stat-card">
          <div className="task-stat-icon total">
            <ListTodo size={20} />
          </div>
          <span>Total Tasks</span>
          <strong>{totalTasks}</strong>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon progress">
            <Clock3 size={20} />
          </div>
          <span>In Progress</span>
          <strong>{inProgressTasks}</strong>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon completed">
            <CheckCircle2 size={20} />
          </div>
          <span>Completed</span>
          <strong>{completedTasks}</strong>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon pending">
            <CircleAlert size={20} />
          </div>
          <span>To Do</span>
          <strong>{pendingTasks}</strong>
        </div>
      </div>

      <section className="tasks-table-section">
        <div className="tasks-table-heading">
          <div>
            <h3>All Tasks</h3>
            <p>View and manage tasks assigned across projects.</p>
          </div>

          <span className="task-count">
            {filteredTasks.length} tasks
          </span>
        </div>

        <div className="tasks-toolbar">
          <div className="task-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search tasks, projects or ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <Select
            className="task-filter-select"
            size="sm"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
            options={[
              { label: "All Statuses", value: "All" },
              { label: "To Do", value: "To Do" },
              { label: "In Progress", value: "In Progress" },
              { label: "Completed", value: "Completed" },
            ]}
          />

          <Select
            className="task-filter-select"
            size="sm"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            aria-label="Filter by priority"
            options={[
              { label: "All Priorities", value: "All" },
              { label: "High Priority", value: "High" },
              { label: "Medium Priority", value: "Medium" },
              { label: "Low Priority", value: "Low" },
            ]}
          />
        </div>

        <div className="tasks-table-wrapper">
          <table className="tasks-table">
            <thead>
              <tr>
                <th className="task-checkbox-column"></th>
                <th>Task</th>
                <th>Project</th>
                <th>Assignee</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td className="task-checkbox-column">
  <Checkbox
    size="sm"
    checked={selectedTasks.includes(task.id)}
    onChange={(event) =>
      toggleTaskSelection(task.id, event.target.checked)
    }
    aria-label={`Select ${task.title}`}
  />
</td>

                  <td>
                    <div className="task-name-cell">
                      <strong>{task.title}</strong>
                      <span>{task.id}</span>
                    </div>
                  </td>

                  <td>{task.project}</td>

                  <td>
                    <div className="task-assignee">
                      <UserRound size={15} />
                      <span>{task.assignee}</span>
                    </div>
                  </td>

                  <td>
                    <div className="task-date">
                      <CalendarDays size={15} />
                      {formatDate(task.dueDate)}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`task-priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <select
                      className={`task-status-select ${task.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      value={task.status}
                      onChange={(event) =>
                        updateTaskStatus(
                          task.id,
                          event.target.value as TaskStatus
                        )
                      }
                      aria-label={`Update status for ${task.title}`}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={7} className="tasks-empty-state">
                    No tasks found. Try changing your search or filters.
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

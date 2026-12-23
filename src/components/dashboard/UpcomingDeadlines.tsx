
import "./UpcomingDeadlines.css";

import { CalendarDays, Clock } from "lucide-react";

interface Deadline {
  id: number;
  project: string;
  task: string;
  date: string;
  daysLeft: string;
  priority: "High" | "Medium" | "Low";
}

const deadlines: Deadline[] = [
  {
    id: 1,
    project: "ERP Implementation",
    task: "Complete database integration",
    date: "Dec 15, 2026",
    daysLeft: "12 days left",
    priority: "High",
  },
  {
    id: 2,
    project: "CRM Platform",
    task: "Complete user authentication module",
    date: "Dec 22, 2026",
    daysLeft: "19 days left",
    priority: "High",
  },
  {
    id: 3,
    project: "Cloud Infrastructure Migration",
    task: "Complete infrastructure testing",
    date: "Dec 10, 2026",
    daysLeft: "7 days left",
    priority: "Medium",
  },
  {
    id: 4,
    project: "Enterprise Mobile Application",
    task: "UI review and approval",
    date: "Dec 30, 2026",
    daysLeft: "27 days left",
    priority: "Low",
  },
];

export function UpcomingDeadlines() {
  return (
    <section className="upcoming-deadlines">
      <div className="section-header">
        <div>
          <h3>Upcoming Deadlines</h3>
          <p>Stay on top of important project dates.</p>
        </div>
      </div>

      <div className="deadline-list">
        {deadlines.map((deadline) => (
          <div className="deadline-item" key={deadline.id}>
            <div className="deadline-calendar">
              <CalendarDays size={19} />
            </div>

            <div className="deadline-content">
              <h4>{deadline.task}</h4>
              <span>{deadline.project}</span>

              <div className="deadline-date">
                <CalendarDays size={13} />
                {deadline.date}
              </div>
            </div>

            <div className="deadline-side">
              <span
                className={`deadline-priority ${deadline.priority.toLowerCase()}`}
              >
                {deadline.priority}
              </span>

              <span className="deadline-time">
                <Clock size={13} />
                {deadline.daysLeft}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

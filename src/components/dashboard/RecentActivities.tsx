
import "./RecentActivities.css";

import {
  FolderPlus,
  CheckCircle2,
  UserPlus,
  RefreshCw,
} from "lucide-react";

interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  icon: typeof FolderPlus;
  color: string;
}

const activities: Activity[] = [
  {
    id: 1,
    user: "Aisyah Rahman",
    action: "created a new project",
    target: "ERP Implementation",
    time: "10 minutes ago",
    icon: FolderPlus,
    color: "purple",
  },
  {
    id: 2,
    user: "Daniel Tan",
    action: "completed a task in",
    target: "CRM Platform",
    time: "35 minutes ago",
    icon: CheckCircle2,
    color: "green",
  },
  {
    id: 3,
    user: "Nur Iman Syafiqah",
    action: "joined the team for",
    target: "Cloud Infrastructure Migration",
    time: "2 hours ago",
    icon: UserPlus,
    color: "blue",
  },
  {
    id: 4,
    user: "Arjun Kumar",
    action: "updated the status of",
    target: "Enterprise Mobile Application",
    time: "4 hours ago",
    icon: RefreshCw,
    color: "orange",
  },
];

export function RecentActivities() {
  return (
    <section className="recent-activities">
      <div className="section-header">
        <div>
          <h3>Recent Activities</h3>
          <p>Latest updates from your team.</p>
        </div>
      </div>

      <div className="activity-list">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div className="activity-item" key={activity.id}>
              <div className={`activity-icon ${activity.color}`}>
                <Icon size={18} />
              </div>

              <div className="activity-content">
                <p>
                  <strong>{activity.user}</strong>{" "}
                  {activity.action}{" "}
                  <strong>{activity.target}</strong>
                </p>

                <span>{activity.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

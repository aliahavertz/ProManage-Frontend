import "./Overview.css";
import { ProjectProgress } from "./ProjectProgress";
import { RecentActivities } from "./RecentActivities";
import { UpcomingDeadlines } from "./UpcomingDeadlines";
import {
  FolderKanban,
  CheckSquare,
  Users,
  Wallet,
} from "lucide-react";

import { StatCard } from "./StatCard";

export function Overview() {
  return (
    <div className="overview-dashboard">
      <div className="stats-grid">
        <StatCard
          title="Total Projects"
          value="24"
          change="+12%"
          description="from last month"
          icon={FolderKanban}
          color="purple"
        />

        <StatCard
          title="Active Tasks"
          value="86"
          change="+8%"
          description="from last month"
          icon={CheckSquare}
          color="blue"
        />

        <StatCard
          title="Team Members"
          value="48"
          change="+6%"
          description="from last month"
          icon={Users}
          color="green"
        />

        <StatCard
          title="Total Budget"
          value="RM 2.4M"
          change="+10%"
          description="from last month"
          icon={Wallet}
          color="orange"
        />
      </div>
      
      <div className="dashboard-columns">
      <ProjectProgress />
      <RecentActivities />
    </div>

    <UpcomingDeadlines />
  </div>
);
}
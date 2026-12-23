import "./StatCard.css";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
  color: "purple" | "blue" | "green" | "orange";
}

export function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>

        <div className={`stat-card-icon ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="stat-card-value">{value}</h3>

      <div className="stat-card-footer">
        <span className="stat-card-change">{change}</span>
        <span className="stat-card-description">{description}</span>
      </div>
    </div>
  );
}

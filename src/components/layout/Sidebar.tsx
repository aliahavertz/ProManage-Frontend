
import "./Sidebar.css";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Milestone,
  BriefcaseBusiness,
  Wallet,
  ChartNoAxesCombined,
  Layers,
  FileText,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navigationGroups = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Projects", icon: FolderKanban },
      { label: "Tasks", icon: CheckSquare },
      { label: "Team", icon: Users },
      { label: "Milestones", icon: Milestone },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Resources", icon: BriefcaseBusiness },
      { label: "Budget", icon: Wallet },
      { label: "Reports", icon: ChartNoAxesCombined },
      { label: "Form Submission", icon: FileText },
    ],
  },
];

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Layers size={20} />
          </div>

          <div className="brand-text">
            <h2>ProManage</h2>
            <span>Enterprise Workspace</span>
          </div>
        </div>

        <div className="organization-section">
          <div className="workspace-label">ORGANIZATION</div>

          <div className="workspace-selector">
            <div className="workspace-avatar">N</div>
            <div>
              <strong>Nexora Technologies</strong>
              <span>Enterprise Workspace</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="sidebar-navigation">
        {navigationGroups.map((group) => (
          <div className="navigation-group" key={group.title}>
            <p className="navigation-heading">{group.title}</p>

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  className={`navigation-item ${isActive ? "active" : ""}`}
                  onClick={() => onNavigate(item.label)}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">AR</div>

          <div className="user-information">
            <strong>Aisyah Rahman</strong>
            <span>Project Manager</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

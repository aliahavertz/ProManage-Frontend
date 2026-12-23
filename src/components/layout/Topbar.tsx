
import { Bell, Search, Settings } from "lucide-react";
import { ThemeToggle } from "../common/ThemeToggle";
import type { Theme } from "../../hooks/useTheme";
import "./Topbar.css";

interface TopbarProps {
  activePage: string;
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (page: string) => void;
}

export function Topbar({
  activePage,
  theme,
  onToggleTheme,
  onNavigate,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <span className="breadcrumb">Workspace /</span>
        <h1>{activePage}</h1>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="topbar-icon-button"
          aria-label="Search"
          title="Search"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          className="topbar-icon-button notification-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <button
          type="button"
          className="topbar-icon-button"
          aria-label="Settings"
          title="Settings"
          onClick={() => onNavigate("Settings")}
        >
          <Settings size={19} />
        </button>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}

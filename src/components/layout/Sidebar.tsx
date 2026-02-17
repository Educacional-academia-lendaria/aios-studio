import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Bot,
  KanbanSquare,
  FileEdit,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { path: "/", label: "Inicio", icon: Home },
  { path: "/agentes", label: "Agentes", icon: Bot },
  { path: "/stories", label: "Stories", icon: KanbanSquare },
  { path: "/editor", label: "Editor .md", icon: FileEdit },
  { path: "/configuracoes", label: "Configuracoes", icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-surface border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white">
          AIOS <span className="text-brand-400">Studio</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Interface visual para Claude Code
        </p>
      </div>

      {/* Navegacao */}
      <nav className="flex-1 p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`sidebar-item w-full ${isActive ? "active" : ""}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="text-xs text-slate-600">
          AIOS Studio v0.1.0
        </div>
      </div>
    </aside>
  );
}

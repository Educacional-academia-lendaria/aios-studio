import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Bot,
  KanbanSquare,
  FileEdit,
  Settings,
  FolderOpen,
} from "lucide-react";
import { useProjectStore } from "../../stores/project-store";
import FileExplorer from "../projects/FileExplorer";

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
  const activeProject = useProjectStore((s) => s.activeProject);

  return (
    <aside className="w-64 bg-surface border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">
              AIOS <span className="text-brand-400">Studio</span>
            </h1>
            <p className="text-[10px] text-slate-600 leading-tight">
              Claude Code Visual Interface
            </p>
          </div>
        </div>
      </div>

      {/* Navegacao */}
      <nav className="p-2 space-y-0.5 border-b border-slate-800">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`sidebar-item w-full ${isActive ? "active" : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* File Explorer */}
      <div className="flex-1 overflow-y-auto">
        {activeProject ? (
          <FileExplorer rootPath={activeProject.path} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <FolderOpen size={24} className="text-slate-700 mb-2" />
            <p className="text-xs text-slate-600">
              Abra um projeto para ver os arquivos
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800 flex items-center justify-between">
        <span className="text-[10px] text-slate-700">v0.1.0</span>
        <span className="text-[10px] text-slate-700">Synkra AI</span>
      </div>
    </aside>
  );
}

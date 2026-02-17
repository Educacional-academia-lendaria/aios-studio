import { FolderOpen, Terminal } from "lucide-react";
import { useProjectStore } from "../../stores/project-store";

export default function TopBar() {
  const activeProject = useProjectStore((s) => s.activeProject);

  return (
    <header className="h-14 bg-surface border-b border-slate-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        {activeProject ? (
          <>
            <FolderOpen size={16} className="text-brand-400" />
            <span className="text-sm font-medium">{activeProject.name}</span>
            <span className="text-xs text-slate-500">{activeProject.path}</span>
          </>
        ) : (
          <span className="text-sm text-slate-500">
            Nenhum projeto selecionado
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-surface-light rounded-lg transition-colors text-slate-400 hover:text-white">
          <Terminal size={18} />
        </button>
      </div>
    </header>
  );
}

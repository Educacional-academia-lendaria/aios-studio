import { FolderOpen, Terminal, Bot } from "lucide-react";
import { useProjectStore } from "../../stores/project-store";
import { useAgentStore } from "../../stores/agent-store";
import { useTerminalStore } from "../../stores/terminal-store";

export default function TopBar() {
  const activeProject = useProjectStore((s) => s.activeProject);
  const activeAgent = useAgentStore((s) => s.activeAgent);
  const toggleTerminal = useTerminalStore((s) => s.toggleVisible);
  const isRunning = useTerminalStore((s) => s.isRunning);

  return (
    <header className="h-12 bg-surface/80 backdrop-blur-sm border-b border-slate-800 flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        {activeProject ? (
          <>
            <FolderOpen size={14} className="text-brand-400" />
            <span className="text-sm font-medium">{activeProject.name}</span>
            <span className="text-xs text-slate-600 hidden sm:inline">{activeProject.path}</span>
            {activeProject.hasAios && (
              <span className="text-[10px] bg-brand-600/20 text-brand-400 px-1.5 py-0.5 rounded font-medium">
                AIOS
              </span>
            )}
          </>
        ) : (
          <span className="text-sm text-slate-500">
            Nenhum projeto selecionado
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {activeAgent && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-light">
            <Bot size={12} style={{ color: activeAgent.color }} />
            <span className="text-xs font-medium" style={{ color: activeAgent.color }}>
              {activeAgent.name}
            </span>
          </div>
        )}

        <button
          onClick={toggleTerminal}
          className="relative p-2 hover:bg-surface-light rounded-lg transition-colors text-slate-400 hover:text-white"
        >
          <Terminal size={16} />
          {isRunning && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          )}
        </button>
      </div>
    </header>
  );
}

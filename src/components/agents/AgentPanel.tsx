import { ArrowLeft, Play, Square } from "lucide-react";
import type { Agent } from "../../types/agent";
import { useClaudeExecution } from "../../hooks/useClaudeExecution";
import { useTerminalStore } from "../../stores/terminal-store";
import { cn } from "../../lib/utils";

interface AgentPanelProps {
  agent: Agent;
  onBack: () => void;
}

export default function AgentPanel({ agent, onBack }: AgentPanelProps) {
  const { execute, isRunning } = useClaudeExecution();
  const lines = useTerminalStore((s) => s.lines);
  const terminalVisible = useTerminalStore((s) => s.isVisible);
  const setTerminalVisible = useTerminalStore((s) => s.setVisible);

  const handleRunCommand = (commandId: string) => {
    execute(agent.id, commandId);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 hover:bg-surface-light rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${agent.color}20` }}
        >
          <span className="text-2xl font-bold" style={{ color: agent.color }}>
            {agent.name[0]}
          </span>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{agent.name}</h2>
          <p className="text-sm" style={{ color: agent.color }}>
            {agent.title}
          </p>
        </div>
        {isRunning && (
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs text-amber-400 font-medium">Executando...</span>
          </div>
        )}
      </div>

      {/* Descricao */}
      <div className="card mb-6">
        <p className="text-sm text-slate-400">{agent.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-slate-600">Prefixo CLI:</span>
          <code className="text-xs bg-surface px-2 py-0.5 rounded text-brand-400">
            @{agent.id}
          </code>
        </div>
      </div>

      {/* Comandos */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Comandos Disponiveis
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {agent.commands.map((cmd) => (
            <button
              key={cmd.id}
              onClick={() => handleRunCommand(cmd.id)}
              disabled={isRunning}
              className={cn(
                "card text-left flex items-start gap-3 transition-all",
                isRunning
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:border-opacity-50 hover:shadow-lg"
              )}
              style={{ borderColor: `${agent.color}22` }}
            >
              <div
                className="mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${agent.color}15` }}
              >
                {isRunning ? (
                  <Square size={14} style={{ color: agent.color }} />
                ) : (
                  <Play size={14} style={{ color: agent.color }} />
                )}
              </div>
              <div>
                <div className="font-medium text-sm">{cmd.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {cmd.description}
                </div>
                <code className="text-[10px] text-slate-600 mt-1 block">
                  *{cmd.id}
                </code>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Terminal Preview */}
      {!terminalVisible && lines.length > 0 && (
        <button
          onClick={() => setTerminalVisible(true)}
          className="w-full card bg-black/30 text-left"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">Ultimo output</span>
            <span className="text-xs text-brand-400">Ver terminal</span>
          </div>
          <div className="font-mono text-xs text-slate-400 line-clamp-3">
            {lines.slice(-3).map((line) => (
              <div key={line.id}>{line.text}</div>
            ))}
          </div>
        </button>
      )}
    </div>
  );
}

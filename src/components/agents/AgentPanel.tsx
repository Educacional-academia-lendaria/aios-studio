import { ArrowLeft, Play } from "lucide-react";
import type { Agent } from "../../types/agent";
import { useAgentStore } from "../../stores/agent-store";

interface AgentPanelProps {
  agent: Agent;
  onBack: () => void;
}

export default function AgentPanel({ agent, onBack }: AgentPanelProps) {
  const { isRunning, output, appendOutput, setRunning } = useAgentStore();

  const handleRunCommand = (commandId: string) => {
    setRunning(true);
    appendOutput(`> @${agent.id} *${commandId}`);
    appendOutput(`Executando comando... (integracao com Claude Code)`);
    // TODO: Integrar com Tauri command real
    setTimeout(() => {
      appendOutput(`Comando ${commandId} finalizado.`);
      setRunning(false);
    }, 2000);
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
        <div>
          <h2 className="text-2xl font-bold" style={{ color: agent.color }}>
            {agent.name} ({agent.title})
          </h2>
          <p className="text-slate-400 text-sm">{agent.description}</p>
        </div>
      </div>

      {/* Comandos */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Comandos Disponiveis</h3>
        <div className="grid grid-cols-2 gap-3">
          {agent.commands.map((cmd) => (
            <button
              key={cmd.id}
              onClick={() => handleRunCommand(cmd.id)}
              disabled={isRunning}
              className="card text-left flex items-start gap-3 hover:border-opacity-50 disabled:opacity-50"
              style={{ borderColor: `${agent.color}33` }}
            >
              <Play
                size={18}
                className="mt-0.5 flex-shrink-0"
                style={{ color: agent.color }}
              />
              <div>
                <div className="font-medium">{cmd.label}</div>
                <div className="text-xs text-slate-500 mt-1">
                  {cmd.description}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Output */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Terminal</h3>
        <div className="bg-black/50 rounded-xl border border-slate-800 p-4 font-mono text-sm min-h-[200px] max-h-[400px] overflow-y-auto">
          {output.length === 0 ? (
            <span className="text-slate-600">
              Clique em um comando para executar...
            </span>
          ) : (
            output.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith(">")
                    ? "text-brand-400"
                    : "text-slate-300"
                }
              >
                {line}
              </div>
            ))
          )}
          {isRunning && (
            <div className="text-amber-400 animate-pulse">Executando...</div>
          )}
        </div>
      </div>
    </div>
  );
}

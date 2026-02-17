import { AGENTS } from "../types/agent";
import AgentCard from "../components/agents/AgentCard";
import AgentPanel from "../components/agents/AgentPanel";
import { useAgentStore } from "../stores/agent-store";

export default function Agents() {
  const { activeAgent, setActiveAgent } = useAgentStore();

  if (activeAgent) {
    return <AgentPanel agent={activeAgent} onBack={() => setActiveAgent(null)} />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Painel de Agentes</h2>
        <p className="text-slate-400 mt-1">
          Clique em um agente para ver seus comandos
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {AGENTS.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onClick={() => setActiveAgent(agent)}
          />
        ))}
      </div>
    </div>
  );
}

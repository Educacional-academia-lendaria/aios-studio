import type { Agent } from "../../types/agent";
import type { LucideProps } from "lucide-react";
import {
  Monitor,
  FlaskConical,
  Building2,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Search,
  Database,
  Rocket,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Monitor,
  FlaskConical,
  Building2,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Search,
  Database,
  Rocket,
};

interface AgentCardProps {
  agent: Agent;
  onClick: () => void;
}

export default function AgentCard({ agent, onClick }: AgentCardProps) {
  const Icon = ICON_MAP[agent.icon] ?? Monitor;

  return (
    <button
      onClick={onClick}
      className="card flex flex-col items-center gap-3 py-6 hover:border-opacity-50 transition-all group"
      style={{ borderColor: `${agent.color}33` }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
        style={{ backgroundColor: `${agent.color}20` }}
      >
        <Icon size={28} style={{ color: agent.color }} />
      </div>
      <div className="text-center">
        <div className="font-semibold">{agent.name}</div>
        <div className="text-xs text-slate-400">{agent.title}</div>
      </div>
      <div className="text-xs text-slate-500 text-center px-2">
        {agent.description}
      </div>
      <span
        className="text-xs px-3 py-1 rounded-full font-medium"
        style={{
          backgroundColor: `${agent.color}20`,
          color: agent.color,
        }}
      >
        Ativar
      </span>
    </button>
  );
}

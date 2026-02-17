import { Settings as SettingsIcon, Cpu, Server, GitBranch } from "lucide-react";

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Configuracoes</h2>
        <p className="text-slate-400 mt-1">
          Gerencie as configuracoes do AIOS Studio
        </p>
      </div>

      <div className="space-y-4">
        {/* Modelo */}
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Cpu size={20} className="text-brand-400" />
            <h3 className="font-semibold">Modelo Claude</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["Opus 4.6", "Sonnet 4.5", "Haiku 4.5"].map((model) => (
              <button
                key={model}
                className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                  model === "Opus 4.6"
                    ? "border-brand-500 bg-brand-600/20 text-brand-400"
                    : "border-slate-700 hover:border-slate-600 text-slate-400"
                }`}
              >
                {model}
              </button>
            ))}
          </div>
        </div>

        {/* MCP Servers */}
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Server size={20} className="text-green-400" />
            <h3 className="font-semibold">Servidores MCP</h3>
          </div>
          <p className="text-sm text-slate-500">
            Gerenciamento de MCP servers sera feito pelo agente @devops (Gage).
          </p>
        </div>

        {/* Git */}
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <GitBranch size={20} className="text-orange-400" />
            <h3 className="font-semibold">Git</h3>
          </div>
          <p className="text-sm text-slate-500">
            Operacoes de git sao gerenciadas pelo agente @devops (Gage).
          </p>
        </div>

        {/* Sobre */}
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon size={20} className="text-slate-400" />
            <h3 className="font-semibold">Sobre</h3>
          </div>
          <div className="text-sm text-slate-500 space-y-1">
            <div>AIOS Studio v0.1.0</div>
            <div>Tauri v2 + React 19 + TypeScript</div>
            <div>Synkra AI</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import {
  Settings as SettingsIcon,
  Cpu,
  Server,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { cn } from "../lib/utils";

type ModelId = "opus" | "sonnet" | "haiku";

interface ModelOption {
  id: ModelId;
  name: string;
  description: string;
  speed: string;
  cost: string;
}

const MODELS: ModelOption[] = [
  {
    id: "opus",
    name: "Claude Opus 4.6",
    description: "Mais capaz, melhor para tarefas complexas",
    speed: "Moderado",
    cost: "$$$",
  },
  {
    id: "sonnet",
    name: "Claude Sonnet 4.5",
    description: "Equilibrio entre capacidade e velocidade",
    speed: "Rapido",
    cost: "$$",
  },
  {
    id: "haiku",
    name: "Claude Haiku 4.5",
    description: "Mais rapido, ideal para tarefas simples",
    speed: "Ultra rapido",
    cost: "$",
  },
];

export default function Settings() {
  const [selectedModel, setSelectedModel] = useState<ModelId>("opus");

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Configuracoes</h2>
        <p className="text-slate-400 mt-1">
          Gerencie as configuracoes do AIOS Studio
        </p>
      </div>

      <div className="space-y-6">
        {/* Modelo */}
        <section className="card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-brand-600/15 flex items-center justify-center">
              <Cpu size={16} className="text-brand-400" />
            </div>
            <div>
              <h3 className="font-semibold">Modelo Claude</h3>
              <p className="text-xs text-slate-500">Selecione o modelo padrao para os agentes</p>
            </div>
          </div>
          <div className="space-y-2">
            {MODELS.map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model.id)}
                className={cn(
                  "w-full flex items-center gap-4 p-3 rounded-lg border transition-all text-left",
                  selectedModel === model.id
                    ? "border-brand-500/50 bg-brand-600/10"
                    : "border-slate-700/50 hover:border-slate-600"
                )}
              >
                <div
                  className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                    selectedModel === model.id
                      ? "border-brand-400"
                      : "border-slate-600"
                  )}
                >
                  {selectedModel === model.id && (
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{model.name}</div>
                  <div className="text-xs text-slate-500">{model.description}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">{model.speed}</div>
                  <div className="text-xs text-slate-600">{model.cost}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* MCP Servers */}
        <section className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-green-600/15 flex items-center justify-center">
              <Server size={16} className="text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold">Servidores MCP</h3>
              <p className="text-xs text-slate-500">Gerenciamento via @devops (Gage)</p>
            </div>
          </div>
          <div className="space-y-2">
            {["EXA (Web Search)", "Context7 (Docs)", "Apify (Scraping)", "Playwright (Browser)"].map(
              (server) => (
                <div
                  key={server}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface/50"
                >
                  <span className="text-sm text-slate-300">{server}</span>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-green-400" />
                    <span className="text-xs text-green-400">Ativo</span>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* Idioma */}
        <section className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-cyan-600/15 flex items-center justify-center">
              <Globe size={16} className="text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold">Idioma</h3>
              <p className="text-xs text-slate-500">Interface do AIOS Studio</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg border border-brand-500/50 bg-brand-600/10 text-sm text-brand-400">
              Portugues (BR)
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-slate-700 text-sm text-slate-500">
              English
            </button>
          </div>
        </section>

        {/* Sobre */}
        <section className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-slate-600/15 flex items-center justify-center">
              <SettingsIcon size={16} className="text-slate-400" />
            </div>
            <h3 className="font-semibold">Sobre</h3>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <div className="text-slate-500">Versao</div>
            <div className="text-slate-300">0.1.0</div>
            <div className="text-slate-500">Framework</div>
            <div className="text-slate-300">Tauri v2 + React 19</div>
            <div className="text-slate-500">Linguagem</div>
            <div className="text-slate-300">TypeScript + Rust</div>
            <div className="text-slate-500">Organizacao</div>
            <div className="text-slate-300">Synkra AI</div>
          </div>
        </section>
      </div>
    </div>
  );
}

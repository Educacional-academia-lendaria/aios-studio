import { FolderPlus, FolderOpen, Sparkles } from "lucide-react";
import { useProjectStore } from "../stores/project-store";

export default function Dashboard() {
  const { projects, setActiveProject } = useProjectStore();

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Bem-vindo ao AIOS Studio</h2>
        <p className="text-slate-400 mt-1">
          Gerencie seus projetos com Claude Code de forma visual
        </p>
      </div>

      {/* Acoes Rapidas */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <button className="card flex flex-col items-center gap-3 py-6 hover:border-brand-500/50">
          <FolderPlus size={32} className="text-brand-400" />
          <span className="font-medium">Novo Projeto</span>
          <span className="text-xs text-slate-500">Criar e configurar</span>
        </button>
        <button className="card flex flex-col items-center gap-3 py-6 hover:border-brand-500/50">
          <FolderOpen size={32} className="text-green-400" />
          <span className="font-medium">Abrir Pasta</span>
          <span className="text-xs text-slate-500">Selecionar projeto existente</span>
        </button>
        <button className="card flex flex-col items-center gap-3 py-6 hover:border-brand-500/50">
          <Sparkles size={32} className="text-amber-400" />
          <span className="font-medium">Instalar AIOS</span>
          <span className="text-xs text-slate-500">npx aios-core install</span>
        </button>
      </div>

      {/* Projetos Recentes */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Projetos Recentes</h3>
        {projects.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-slate-500">
              Nenhum projeto aberto ainda.
            </p>
            <p className="text-slate-600 text-sm mt-2">
              Clique em "Abrir Pasta" para comecar.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {projects.map((project) => (
              <button
                key={project.path}
                onClick={() => setActiveProject(project)}
                className="card w-full text-left flex items-center gap-4"
              >
                <FolderOpen size={20} className="text-brand-400" />
                <div className="flex-1">
                  <div className="font-medium">{project.name}</div>
                  <div className="text-xs text-slate-500">{project.path}</div>
                </div>
                {project.hasAios && (
                  <span className="text-xs bg-brand-600/20 text-brand-400 px-2 py-1 rounded">
                    AIOS
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

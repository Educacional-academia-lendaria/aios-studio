import { useCallback, useEffect, useState } from "react";
import {
  FolderPlus,
  FolderOpen,
  Bot,
  KanbanSquare,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useProjectStore } from "../stores/project-store";
import { useToastStore } from "../stores/toast-store";
import {
  isTauri,
  openFolderDialog,
  detectProject,
  scanProjects,
} from "../lib/tauri";
import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";

export default function Dashboard() {
  const navigate = useNavigate();
  const { projects, setProjects, setActiveProject, addProject } =
    useProjectStore();
  const toast = useToastStore();
  const [scanning, setScanning] = useState(false);

  // Scan inicial do home dir
  useEffect(() => {
    if (projects.length > 0 || !isTauri()) return;
    setScanning(true);
    scanProjects(String(process.env.HOME || "/Users"))
      .then(setProjects)
      .catch(() => {})
      .finally(() => setScanning(false));
  }, [projects.length, setProjects]);

  const handleOpenFolder = useCallback(async () => {
    if (!isTauri()) {
      // Mock para dev no browser
      const mockProject = {
        name: "meu-projeto",
        path: "/Users/lucas/meu-projeto",
        hasAios: true,
        hasClaudeMd: true,
        storiesCount: 3,
      };
      addProject(mockProject);
      setActiveProject(mockProject);
      toast.addToast("success", "Projeto aberto: meu-projeto");
      return;
    }

    const path = await openFolderDialog();
    if (!path) return;

    try {
      const project = await detectProject(path);
      addProject(project);
      setActiveProject(project);
      toast.addToast("success", `Projeto aberto: ${project.name}`);
    } catch (err) {
      toast.addToast("error", "Falha ao abrir projeto");
    }
  }, [addProject, setActiveProject, toast]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight">
          Bem-vindo ao AIOS{" "}
          <span className="text-brand-400">Studio</span>
        </h2>
        <p className="text-slate-400 mt-2 text-lg">
          Gerencie seus projetos com Claude Code de forma visual
        </p>
      </div>

      {/* Acoes Rapidas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <button
          onClick={handleOpenFolder}
          className="card group flex items-center gap-4 py-5 hover:border-brand-500/30"
        >
          <div className="w-12 h-12 rounded-xl bg-brand-600/15 flex items-center justify-center
                        group-hover:bg-brand-600/25 transition-colors">
            <FolderOpen size={24} className="text-brand-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold">Abrir Projeto</div>
            <div className="text-xs text-slate-500">Selecionar pasta existente</div>
          </div>
        </button>

        <button
          onClick={() => navigate("/agentes")}
          className="card group flex items-center gap-4 py-5 hover:border-green-500/30"
        >
          <div className="w-12 h-12 rounded-xl bg-green-600/15 flex items-center justify-center
                        group-hover:bg-green-600/25 transition-colors">
            <Bot size={24} className="text-green-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold">Agentes</div>
            <div className="text-xs text-slate-500">9 agentes especializados</div>
          </div>
        </button>

        <button
          onClick={() => navigate("/stories")}
          className="card group flex items-center gap-4 py-5 hover:border-amber-500/30"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-600/15 flex items-center justify-center
                        group-hover:bg-amber-600/25 transition-colors">
            <KanbanSquare size={24} className="text-amber-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold">Stories</div>
            <div className="text-xs text-slate-500">Kanban de desenvolvimento</div>
          </div>
        </button>
      </div>

      {/* Projetos */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Projetos Detectados</h3>
          {scanning && <Spinner size="sm" />}
        </div>

        {projects.length === 0 && !scanning ? (
          <EmptyState
            icon={FolderPlus}
            title="Nenhum projeto encontrado"
            description="Clique em 'Abrir Projeto' para selecionar uma pasta com AIOS ou CLAUDE.md"
            action={{ label: "Abrir Projeto", onClick: handleOpenFolder }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projects.map((project) => (
              <button
                key={project.path}
                onClick={() => {
                  setActiveProject(project);
                  toast.addToast("info", `Projeto ativo: ${project.name}`);
                }}
                className="card w-full text-left flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-lighter flex items-center justify-center">
                  <FolderOpen size={18} className="text-brand-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{project.name}</div>
                  <div className="text-xs text-slate-500 truncate">
                    {project.path}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {project.hasAios && (
                    <span className="text-[10px] bg-brand-600/20 text-brand-400 px-1.5 py-0.5 rounded font-medium">
                      AIOS
                    </span>
                  )}
                  {project.storiesCount !== undefined && project.storiesCount > 0 && (
                    <span className="text-[10px] bg-amber-600/20 text-amber-400 px-1.5 py-0.5 rounded font-medium">
                      {project.storiesCount} stories
                    </span>
                  )}
                  <ArrowRight
                    size={14}
                    className="text-slate-600 group-hover:text-slate-400 transition-colors"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { FileEdit, Save, Eye, FolderOpen, RotateCcw } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useProjectStore } from "../stores/project-store";
import { useToastStore } from "../stores/toast-store";
import { isTauri, readFile, writeFile } from "../lib/tauri";
import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";

const DEFAULT_TEMPLATE = `# CLAUDE.md

## Instrucoes do Projeto

Descreva aqui as instrucoes especificas para o Claude Code neste projeto.

## Padroes de Codigo

- Use TypeScript
- Imports absolutos com @/
- Componentes em PascalCase

## Agentes

Configure quais agentes estao disponiveis e suas permissoes.

## Convencoes Git

- feat: Nova funcionalidade
- fix: Correcao de bug
- docs: Documentacao
`;

export default function Editor() {
  const activeProject = useProjectStore((s) => s.activeProject);
  const toast = useToastStore();
  const [content, setContent] = useState("");
  const [originalContent, setOriginalContent] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filePath, setFilePath] = useState("");

  const hasChanges = content !== originalContent;

  // Carregar CLAUDE.md do projeto ativo
  const loadFile = useCallback(async () => {
    if (!activeProject) return;

    const possiblePaths = [
      `${activeProject.path}/CLAUDE.md`,
      `${activeProject.path}/.claude/CLAUDE.md`,
    ];

    setLoading(true);
    for (const path of possiblePaths) {
      try {
        if (isTauri()) {
          const data = await readFile(path);
          setContent(data);
          setOriginalContent(data);
          setFilePath(path);
          setLoading(false);
          return;
        }
      } catch {
        continue;
      }
    }

    // Nenhum arquivo encontrado — usar template
    setContent(DEFAULT_TEMPLATE);
    setOriginalContent("");
    setFilePath(`${activeProject.path}/CLAUDE.md`);
    setLoading(false);
  }, [activeProject]);

  useEffect(() => {
    loadFile();
  }, [loadFile]);

  const handleSave = async () => {
    if (!filePath) return;
    setSaving(true);
    try {
      if (isTauri()) {
        await writeFile(filePath, content);
      }
      setOriginalContent(content);
      toast.addToast("success", "CLAUDE.md salvo com sucesso");
    } catch (err) {
      toast.addToast("error", "Falha ao salvar arquivo");
    } finally {
      setSaving(false);
    }
  };

  const handleRevert = () => {
    setContent(originalContent || DEFAULT_TEMPLATE);
    toast.addToast("info", "Alteracoes descartadas");
  };

  if (!activeProject) {
    return (
      <EmptyState
        icon={FolderOpen}
        title="Nenhum projeto selecionado"
        description="Abra um projeto no Dashboard para editar o CLAUDE.md"
      />
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Editor CLAUDE.md</h2>
          <p className="text-xs text-slate-500 mt-1">{filePath}</p>
        </div>
        <div className="flex gap-2">
          {hasChanges && (
            <button onClick={handleRevert} className="btn-secondary flex items-center gap-2">
              <RotateCcw size={14} />
              Descartar
            </button>
          )}
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn-secondary flex items-center gap-2"
          >
            <Eye size={14} />
            {showPreview ? "Editar" : "Preview"}
          </button>
          <button
            onClick={handleSave}
            disabled={!hasChanges || saving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? <Spinner size="sm" /> : <Save size={14} />}
            Salvar
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        {/* File tab */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-700 bg-surface/50">
          <FileEdit size={14} className="text-brand-400" />
          <span className="text-xs font-medium">CLAUDE.md</span>
          {hasChanges && (
            <span className="w-2 h-2 rounded-full bg-amber-400" title="Alteracoes nao salvas" />
          )}
          <span className="text-[10px] text-slate-600 ml-auto">
            {content.split("\n").length} linhas | {content.length} caracteres
          </span>
        </div>

        {showPreview ? (
          <div className="p-6 min-h-[500px] prose prose-invert prose-sm max-w-none">
            <pre className="whitespace-pre-wrap text-slate-300 text-sm font-sans leading-relaxed">
              {content}
            </pre>
          </div>
        ) : (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[500px] bg-transparent text-slate-300 text-sm
                     font-mono resize-none focus:outline-none p-6 leading-6"
            spellCheck={false}
            placeholder="Escreva as instrucoes para o Claude Code..."
          />
        )}
      </div>
    </div>
  );
}

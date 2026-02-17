import { FileEdit, Save, Eye } from "lucide-react";
import { useState } from "react";

const DEFAULT_TEMPLATE = `# CLAUDE.md

## Instrucoes do Projeto

Descreva aqui as instrucoes especificas para o Claude Code neste projeto.

## Padroes de Codigo

- Use TypeScript
- Imports absolutos com @/
- Componentes em PascalCase

## Agentes

Configure quais agentes estao disponiveis e suas permissoes.
`;

export default function Editor() {
  const [content, setContent] = useState(DEFAULT_TEMPLATE);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">Editor CLAUDE.md</h2>
          <p className="text-slate-400 mt-1">
            Edite as instrucoes do Claude Code para o seu projeto
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn-secondary flex items-center gap-2"
          >
            <Eye size={16} />
            {showPreview ? "Editar" : "Preview"}
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Save size={16} />
            Salvar
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-700">
          <FileEdit size={16} className="text-brand-400" />
          <span className="text-sm font-medium">CLAUDE.md</span>
          <span className="text-xs text-slate-500 ml-auto">
            {content.length} caracteres
          </span>
        </div>

        {showPreview ? (
          <div className="prose prose-invert prose-sm max-w-none min-h-[400px] p-4">
            <pre className="whitespace-pre-wrap text-slate-300 text-sm">
              {content}
            </pre>
          </div>
        ) : (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[400px] bg-transparent text-slate-300 text-sm
                     font-mono resize-none focus:outline-none p-4"
            spellCheck={false}
          />
        )}
      </div>
    </div>
  );
}

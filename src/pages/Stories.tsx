import type { StoryStatus } from "../types/story";
import { STATUS_LABELS, STATUS_COLORS } from "../types/story";

const COLUMNS: StoryStatus[] = ["Draft", "Ready", "InProgress", "InReview", "Done"];

export default function Stories() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Quadro de Stories</h2>
        <p className="text-slate-400 mt-1">
          Acompanhe o progresso das stories do seu projeto
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((status) => (
          <div key={status} className="flex-shrink-0 w-64">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[status] }}
              />
              <h3 className="font-semibold text-sm">
                {STATUS_LABELS[status]}
              </h3>
              <span className="text-xs text-slate-500 ml-auto">0</span>
            </div>

            <div className="bg-surface-light/50 rounded-xl p-3 min-h-[300px] border border-slate-800/50">
              <div className="text-center py-8 text-slate-600 text-sm">
                Nenhuma story
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

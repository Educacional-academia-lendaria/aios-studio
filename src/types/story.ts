export type StoryStatus = "Draft" | "Ready" | "InProgress" | "InReview" | "Done";

export interface Story {
  id: string;
  title: string;
  status: StoryStatus;
  epicId?: string;
  assignedAgent?: string;
  filePath: string;
}

export const STATUS_LABELS: Record<StoryStatus, string> = {
  Draft: "Rascunho",
  Ready: "Pronta",
  InProgress: "Em Progresso",
  InReview: "Em Revisao",
  Done: "Concluida",
};

export const STATUS_COLORS: Record<StoryStatus, string> = {
  Draft: "#94A3B8",
  Ready: "#3B82F6",
  InProgress: "#F59E0B",
  InReview: "#8B5CF6",
  Done: "#10B981",
};

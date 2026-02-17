import { create } from "zustand";
import type { Agent } from "../types/agent";

interface AgentState {
  activeAgent: Agent | null;
  isRunning: boolean;
  output: string[];
  setActiveAgent: (agent: Agent | null) => void;
  setRunning: (running: boolean) => void;
  appendOutput: (line: string) => void;
  clearOutput: () => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  activeAgent: null,
  isRunning: false,
  output: [],
  setActiveAgent: (activeAgent) => set({ activeAgent }),
  setRunning: (isRunning) => set({ isRunning }),
  appendOutput: (line) =>
    set((state) => ({ output: [...state.output, line] })),
  clearOutput: () => set({ output: [] }),
}));

import { create } from "zustand";

interface TerminalState {
  lines: TerminalLine[];
  isVisible: boolean;
  isRunning: boolean;
  appendLine: (text: string, type?: TerminalLine["type"]) => void;
  clear: () => void;
  setVisible: (visible: boolean) => void;
  toggleVisible: () => void;
  setRunning: (running: boolean) => void;
}

export interface TerminalLine {
  id: number;
  text: string;
  type: "stdout" | "stderr" | "command" | "system";
  timestamp: number;
}

let lineCounter = 0;

export const useTerminalStore = create<TerminalState>((set) => ({
  lines: [],
  isVisible: false,
  isRunning: false,
  appendLine: (text, type = "stdout") =>
    set((state) => ({
      lines: [
        ...state.lines,
        { id: ++lineCounter, text, type, timestamp: Date.now() },
      ],
    })),
  clear: () => set({ lines: [] }),
  setVisible: (isVisible) => set({ isVisible }),
  toggleVisible: () => set((state) => ({ isVisible: !state.isVisible })),
  setRunning: (isRunning) => set({ isRunning }),
}));

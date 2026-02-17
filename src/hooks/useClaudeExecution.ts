import { useCallback, useRef } from "react";
import { useTerminalStore } from "../stores/terminal-store";
import { useToastStore } from "../stores/toast-store";
import { useProjectStore } from "../stores/project-store";
import { isTauri, runClaude, onClaudeOutput, onClaudeError } from "../lib/tauri";

export function useClaudeExecution() {
  const terminal = useTerminalStore();
  const toast = useToastStore();
  const activeProject = useProjectStore((s) => s.activeProject);
  const unlistenRef = useRef<(() => void) | null>(null);
  const unlistenErrRef = useRef<(() => void) | null>(null);

  const execute = useCallback(
    async (agent: string, command: string) => {
      if (!activeProject) {
        toast.addToast("warning", "Selecione um projeto primeiro");
        return;
      }

      terminal.clear();
      terminal.setVisible(true);
      terminal.setRunning(true);
      terminal.appendLine(`@${agent} *${command}`, "command");
      terminal.appendLine(
        `Projeto: ${activeProject.path}`,
        "system"
      );

      if (!isTauri()) {
        // Mock para desenvolvimento no browser
        terminal.appendLine("(Modo desenvolvimento — simulando execucao)", "system");
        await new Promise((r) => setTimeout(r, 500));
        terminal.appendLine(`Ativando agente @${agent}...`, "stdout");
        await new Promise((r) => setTimeout(r, 1000));
        terminal.appendLine(`Executando *${command}...`, "stdout");
        await new Promise((r) => setTimeout(r, 1500));
        terminal.appendLine("Comando finalizado com sucesso.", "stdout");
        terminal.setRunning(false);
        toast.addToast("success", `Comando *${command} finalizado`);
        return;
      }

      try {
        // Registrar listeners de streaming
        unlistenRef.current = await onClaudeOutput((line) => {
          terminal.appendLine(line, "stdout");
        });
        unlistenErrRef.current = await onClaudeError((error) => {
          terminal.appendLine(error, "stderr");
        });

        await runClaude(activeProject.path, agent, command);
        toast.addToast("success", `Comando *${command} finalizado`);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        terminal.appendLine(`ERRO: ${msg}`, "stderr");
        toast.addToast("error", `Falha: ${msg}`);
      } finally {
        terminal.setRunning(false);
        unlistenRef.current?.();
        unlistenErrRef.current?.();
      }
    },
    [activeProject, terminal, toast]
  );

  return { execute, isRunning: terminal.isRunning };
}

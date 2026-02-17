import { useRef, useEffect } from "react";
import { Terminal, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { useTerminalStore } from "../../stores/terminal-store";
import { cn } from "../../lib/utils";

const LINE_COLORS = {
  stdout: "text-slate-300",
  stderr: "text-red-400",
  command: "text-brand-400",
  system: "text-amber-400",
};

export default function TerminalPanel() {
  const { lines, isVisible, isRunning, toggleVisible, clear } =
    useTerminalStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div
      className={cn(
        "border-t border-slate-800 bg-black/40 transition-all duration-300",
        isVisible ? "h-64" : "h-10"
      )}
    >
      {/* Header */}
      <button
        onClick={toggleVisible}
        className="w-full h-10 flex items-center justify-between px-4
                   hover:bg-surface-light/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-slate-500" />
          <span className="text-xs font-medium text-slate-400">Terminal</span>
          {isRunning && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs text-amber-400">Executando...</span>
            </span>
          )}
          {lines.length > 0 && (
            <span className="text-xs text-slate-600">
              {lines.length} linhas
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {isVisible && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clear();
              }}
              className="p-1 hover:bg-surface-lighter rounded text-slate-500 hover:text-slate-300"
            >
              <Trash2 size={12} />
            </button>
          )}
          {isVisible ? (
            <ChevronDown size={14} className="text-slate-500" />
          ) : (
            <ChevronUp size={14} className="text-slate-500" />
          )}
        </div>
      </button>

      {/* Content */}
      {isVisible && (
        <div
          ref={scrollRef}
          className="h-[calc(100%-2.5rem)] overflow-y-auto px-4 py-2 font-mono text-xs leading-5"
        >
          {lines.length === 0 ? (
            <span className="text-slate-600">
              Terminal pronto. Execute um comando para ver o output aqui.
            </span>
          ) : (
            lines.map((line) => (
              <div key={line.id} className={LINE_COLORS[line.type]}>
                {line.type === "command" && (
                  <span className="text-slate-600 mr-2">$</span>
                )}
                {line.text}
              </div>
            ))
          )}
          {isRunning && (
            <div className="text-amber-400 animate-pulse">
              <span className="inline-block w-2 h-3 bg-amber-400/60 animate-blink" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

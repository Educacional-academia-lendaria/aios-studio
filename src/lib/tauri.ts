import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { open } from "@tauri-apps/plugin-dialog";
import type { Project } from "../types/project";

// ============================================================
// Project Operations
// ============================================================

interface ProjectInfo {
  name: string;
  path: string;
  has_aios: boolean;
  has_claude_md: boolean;
  stories_count: number;
}

function toProject(info: ProjectInfo): Project {
  return {
    name: info.name,
    path: info.path,
    hasAios: info.has_aios,
    hasClaudeMd: info.has_claude_md,
    storiesCount: info.stories_count,
  };
}

export async function scanProjects(rootPath: string): Promise<Project[]> {
  const infos = await invoke<ProjectInfo[]>("scan_projects", {
    rootPath,
  });
  return infos.map(toProject);
}

export async function detectProject(path: string): Promise<Project> {
  const info = await invoke<ProjectInfo>("detect_aios_project", { path });
  return toProject(info);
}

export async function openFolderDialog(): Promise<string | null> {
  const selected = await open({
    directory: true,
    multiple: false,
    title: "Selecionar pasta do projeto",
  });
  return selected as string | null;
}

// ============================================================
// File Operations
// ============================================================

export async function readFile(path: string): Promise<string> {
  return invoke<string>("read_text_file", { path });
}

export async function writeFile(
  path: string,
  content: string
): Promise<void> {
  return invoke("write_text_file", { path, content });
}

export interface DirEntry {
  name: string;
  path: string;
  is_dir: boolean;
  size: number;
}

export async function listDirectory(path: string): Promise<DirEntry[]> {
  return invoke<DirEntry[]>("list_directory", { path });
}

// ============================================================
// Claude Code Execution
// ============================================================

export async function runClaude(
  projectPath: string,
  agent: string,
  command: string
): Promise<string> {
  return invoke<string>("run_claude", {
    projectPath,
    agent,
    command,
  });
}

export function onClaudeOutput(
  callback: (line: string) => void
): Promise<() => void> {
  return listen<string>("claude-output", (event) => {
    callback(event.payload);
  });
}

export function onClaudeError(
  callback: (error: string) => void
): Promise<() => void> {
  return listen<string>("claude-error", (event) => {
    callback(event.payload);
  });
}

// ============================================================
// Environment Detection
// ============================================================

let _isTauri: boolean | null = null;

export function isTauri(): boolean {
  if (_isTauri === null) {
    _isTauri = typeof window !== "undefined" && "__TAURI__" in window;
  }
  return _isTauri;
}

# AIOS Studio — Documento de Arquitetura

**Versao:** 1.0.0
**Data:** 2026-02-16
**Status:** Draft
**Stack:** Tauri v2 + React 19 + TypeScript + Tailwind CSS v4

---

## 1. Visao Geral

AIOS Studio e um aplicativo desktop cross-platform que fornece uma interface grafica intuitiva para o Claude Code e o framework AIOS. Projetado para usuarios leigos, substitui comandos CLI por botoes, paineis visuais e workflows guiados — tudo em portugues.

### Principios de Design

| Principio | Descricao |
|-----------|-----------|
| **Zero CLI** | Usuario nunca precisa digitar comandos |
| **PT-BR First** | Toda interface em portugues |
| **Progressive Disclosure** | Complexidade revelada gradualmente |
| **Fail Safe** | Erros exibidos de forma amigavel, com sugestoes |
| **Cross-Platform** | Mac, Windows, Ubuntu com mesma experiencia |

### Publico-Alvo

- Pessoas que ja tem Claude Code e AIOS instalados
- Nao tem experiencia com terminal/CLI
- Querem usar agentes de IA sem barreira tecnica

---

## 2. Diagrama de Arquitetura

```
+================================================================+
|                      AIOS Studio (Tauri v2)                     |
+================================================================+
|                                                                 |
|  +---------------------------+  +----------------------------+  |
|  |     FRONTEND (WebView)    |  |    BACKEND (Rust/Tauri)    |  |
|  |     React 19 + TS         |  |                            |  |
|  |                           |  |  +----------------------+  |  |
|  |  +---------------------+  |  |  | Process Manager      |  |  |
|  |  | App Shell           |  |  |  | - spawn_claude()     |  |  |
|  |  | - Sidebar           |  |  |  | - spawn_aios()       |  |  |
|  |  | - TopBar            |  |  |  | - kill_process()     |  |  |
|  |  | - Content Area      |  |  |  | - stream_output()    |  |  |
|  |  +---------------------+  |  |  +----------------------+  |  |
|  |                           |  |                            |  |
|  |  +---------------------+  |  |  +----------------------+  |  |
|  |  | Pages               |  |  |  | File System          |  |  |
|  |  | - Dashboard         |  |  |  | - list_dir()         |  |  |
|  |  | - Projetos          |  |  |  | - read_file()        |  |  |
|  |  | - Agentes           |  |  |  | - write_file()       |  |  |
|  |  | - Stories           |  |  |  | - watch_dir()        |  |  |
|  |  | - Editor CLAUDE.md  |  |  |  +----------------------+  |  |
|  |  | - Terminal          |  |  |                            |  |
|  |  | - Configuracoes     |  |  |  +----------------------+  |  |
|  |  +---------------------+  |  |  | Project Scanner      |  |  |
|  |                           |  |  | - detect_aios()      |  |  |
|  |  +---------------------+  |  |  | - detect_claude_md() |  |  |
|  |  | State (Zustand)     |  |  |  | - scan_stories()     |  |  |
|  |  | - projects          |  |  |  | - read_config()      |  |  |
|  |  | - activeAgent       |  |  |  +----------------------+  |  |
|  |  | - terminal          |  |  |                            |  |
|  |  | - settings          |  |  |  +----------------------+  |  |
|  |  +---------------------+  |  |  | Config Manager       |  |  |
|  |                           |  |  | - get_settings()     |  |  |
|  +---------------------------+  |  | - set_settings()     |  |  |
|                                 |  | - get_mcp_servers()  |  |  |
|  +---------------------------+  |  +----------------------+  |  |
|  |   IPC (Tauri Commands)    |  |                            |  |
|  |   invoke("command", args) |  |                            |  |
|  |   listen("event")        |  |                            |  |
|  +---------------------------+  +----------------------------+  |
|                                                                 |
+================================================================+
         |                    |                    |
         v                    v                    v
   +-----------+      +--------------+     +-------------+
   | Claude    |      | File System  |     | ~/.claude/  |
   | Code CLI  |      | (Projetos)   |     | config.json |
   +-----------+      +--------------+     +-------------+
```

---

## 3. Estrutura de Pastas

```
aios-studio/
├── docs/
│   └── architecture.md          # Este documento
├── src/                         # Frontend (React)
│   ├── assets/                  # Icones, imagens
│   ├── components/              # Componentes reutilizaveis
│   │   ├── layout/
│   │   │   ├── AppShell.tsx     # Layout principal
│   │   │   ├── Sidebar.tsx      # Sidebar de navegacao
│   │   │   └── TopBar.tsx       # Barra superior
│   │   ├── agents/
│   │   │   ├── AgentGrid.tsx    # Grid de agentes
│   │   │   ├── AgentCard.tsx    # Card individual do agente
│   │   │   └── AgentPanel.tsx   # Painel de comandos do agente
│   │   ├── terminal/
│   │   │   └── Terminal.tsx     # Terminal embutido (xterm.js)
│   │   ├── editor/
│   │   │   └── ClaudeMdEditor.tsx # Editor visual de CLAUDE.md
│   │   ├── projects/
│   │   │   ├── ProjectList.tsx  # Lista de projetos
│   │   │   ├── ProjectCard.tsx  # Card de projeto
│   │   │   └── FileExplorer.tsx # Navegador de arquivos
│   │   ├── stories/
│   │   │   ├── StoryBoard.tsx   # Kanban de stories
│   │   │   └── StoryCard.tsx    # Card individual da story
│   │   └── ui/                  # shadcn/ui components
│   ├── pages/
│   │   ├── Dashboard.tsx        # Pagina inicial
│   │   ├── Projects.tsx         # Gerenciador de projetos
│   │   ├── Agents.tsx           # Painel de agentes
│   │   ├── Stories.tsx          # Kanban de stories
│   │   ├── Editor.tsx           # Editor CLAUDE.md
│   │   └── Settings.tsx         # Configuracoes
│   ├── stores/
│   │   ├── project-store.ts     # Estado de projetos
│   │   ├── agent-store.ts       # Estado de agentes
│   │   ├── terminal-store.ts    # Estado do terminal
│   │   └── settings-store.ts    # Configuracoes
│   ├── lib/
│   │   ├── tauri.ts             # Wrappers dos comandos Tauri
│   │   ├── i18n.ts              # Internacionalizacao (PT-BR)
│   │   └── utils.ts             # Utilitarios
│   ├── types/
│   │   ├── agent.ts             # Tipos de agentes
│   │   ├── project.ts           # Tipos de projetos
│   │   └── story.ts             # Tipos de stories
│   ├── App.tsx                  # Componente raiz
│   ├── main.tsx                 # Entry point
│   └── index.css                # Estilos globais (Tailwind)
├── src-tauri/                   # Backend (Rust)
│   ├── src/
│   │   ├── main.rs              # Entry point Tauri
│   │   ├── lib.rs               # Modulo principal
│   │   ├── commands/
│   │   │   ├── mod.rs
│   │   │   ├── process.rs       # Gerenciar processos CLI
│   │   │   ├── filesystem.rs    # Operacoes de arquivo
│   │   │   ├── project.rs       # Scanner de projetos
│   │   │   └── config.rs        # Gerenciar configuracoes
│   │   └── state.rs             # Estado global da app
│   ├── Cargo.toml
│   ├── tauri.conf.json          # Configuracao Tauri
│   └── icons/                   # Icones da app
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
├── .gitignore
└── README.md
```

---

## 4. Fluxos Principais do Usuario

### 4.1 Primeiro Acesso

```
Abrir App → Tela de Boas-vindas → Selecionar pasta de projeto
→ Detectar AIOS automaticamente → Dashboard do projeto
```

### 4.2 Ativar Agente e Executar Comando

```
Dashboard → Clicar "Agentes" → Grid de agentes
→ Clicar em "Dex (Dev)" → Painel de comandos
→ Clicar "Implementar Story" → Selecionar story da lista
→ Terminal abre mostrando execucao em tempo real
→ Progresso visual (barra/steps)
```

### 4.3 Gerenciar Stories (Kanban)

```
Dashboard → Clicar "Stories" → Kanban visual
→ Ver stories em colunas: Draft | Ready | InProgress | InReview | Done
→ Arrastar story entre colunas (chama agente correspondente)
→ Clicar na story → Ver detalhes, AC, status
```

### 4.4 Editar CLAUDE.md

```
Dashboard → Clicar "Configurar .md" → Editor visual
→ Secoes colapsiveis: Agentes, Padroes, Git, etc.
→ Editar secao → Preview ao lado → Salvar
→ Backup automatico antes de salvar
```

### 4.5 Navegar Arquivos

```
Sidebar → Arvore de pastas do projeto
→ Clicar arquivo → Preview no painel central
→ Duplo-clique → Abrir no editor do sistema
```

---

## 5. Comunicacao Frontend <-> Backend (Tauri Commands)

### 5.1 Comandos Tauri (Rust → Frontend)

```typescript
// Frontend invoca comando Rust
import { invoke } from '@tauri-apps/api/core';

// Executar Claude Code com agente
const output = await invoke('run_claude', {
  projectPath: '/Users/lucas/meu-app',
  agent: 'dev',
  command: '*develop',
  args: { storyId: '6.1.1' }
});

// Listar projetos AIOS detectados
const projects = await invoke('scan_projects', {
  rootPath: '/Users/lucas'
});

// Ler CLAUDE.md
const content = await invoke('read_file', {
  path: '/Users/lucas/meu-app/CLAUDE.md'
});

// Salvar CLAUDE.md
await invoke('write_file', {
  path: '/Users/lucas/meu-app/CLAUDE.md',
  content: newContent
});
```

### 5.2 Eventos (Streaming de output)

```typescript
import { listen } from '@tauri-apps/api/event';

// Streaming do output do Claude Code
const unlisten = await listen('claude-output', (event) => {
  terminal.write(event.payload as string);
});

// Progresso de operacao
const unlisten2 = await listen('operation-progress', (event) => {
  setProgress(event.payload);
});
```

### 5.3 Comandos Rust (Backend)

```rust
#[tauri::command]
async fn run_claude(
    project_path: String,
    agent: String,
    command: String,
    app: tauri::AppHandle,
) -> Result<(), String> {
    let mut child = Command::new("claude")
        .args(&[
            "--project", &project_path,
            "-p", &format!("@{} {}", agent, command),
        ])
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| e.to_string())?;

    // Stream output para frontend
    let stdout = child.stdout.take().unwrap();
    let reader = BufReader::new(stdout);
    for line in reader.lines() {
        if let Ok(line) = line {
            app.emit("claude-output", &line).ok();
        }
    }
    Ok(())
}

#[tauri::command]
async fn scan_projects(root_path: String) -> Result<Vec<Project>, String> {
    // Escaneia pastas buscando .aios-core/ ou CLAUDE.md
    let mut projects = Vec::new();
    // ... logica de scan
    Ok(projects)
}
```

---

## 6. Stack Detalhada com Justificativas

| Tecnologia | Versao | Justificativa |
|-----------|--------|---------------|
| **Tauri v2** | 2.x | Cross-platform, bundle ~5MB, seguro, nativo |
| **React 19** | 19.x | Ecossistema maduro, community components |
| **TypeScript** | 5.x | Type safety, melhor DX, autocomplete |
| **Tailwind CSS v4** | 4.x | Utility-first, rapido, consistente |
| **shadcn/ui** | latest | Componentes acessiveis, customizaveis, bonitos |
| **Zustand** | 5.x | State management simples, sem boilerplate |
| **xterm.js** | 5.x | Terminal emulator robusto, usado no VS Code |
| **Vite** | 6.x | Build tool rapido, HMR instantaneo |
| **React Router** | 7.x | Roteamento SPA, nested routes |

### Por que NAO Electron?

| Aspecto | Tauri v2 | Electron |
|---------|----------|----------|
| Bundle size | ~5-10 MB | ~150-300 MB |
| RAM idle | ~30 MB | ~100-200 MB |
| Startup | < 1s | 2-5s |
| Seguranca | Sandbox Rust | Node.js full access |
| Auto-update | Built-in | Requer electron-updater |

---

## 7. Consideracoes de Seguranca

### 7.1 Tauri Security Model

- **CSP (Content Security Policy):** Restritivo por padrao
- **IPC Allowlist:** Apenas comandos registrados podem ser invocados
- **No Node.js:** Frontend nao tem acesso a filesystem diretamente
- **Sandbox:** Processos web isolados do sistema

### 7.2 Permissoes de Arquivo

```json
// tauri.conf.json - capabilities
{
  "permissions": [
    "core:default",
    "shell:allow-spawn",
    "shell:allow-execute",
    "fs:allow-read",
    "fs:allow-write",
    "dialog:allow-open",
    "process:allow-exit"
  ]
}
```

### 7.3 Protecoes

- Nunca armazenar API keys no frontend
- Sanitizar todos os paths antes de spawn
- Validar input do usuario antes de enviar ao CLI
- Rate limit em comandos destrutivos (delete, etc.)
- Confirmacao visual para operacoes irreversiveis

---

## 8. Plano de Build e Distribuicao

### 8.1 Build por Plataforma

```bash
# macOS (Apple Silicon + Intel)
cargo tauri build --target universal-apple-darwin
# Output: .dmg, .app

# Windows
cargo tauri build --target x86_64-pc-windows-msvc
# Output: .msi, .exe (NSIS)

# Linux (Ubuntu/Debian)
cargo tauri build --target x86_64-unknown-linux-gnu
# Output: .deb, .AppImage
```

### 8.2 CI/CD (GitHub Actions)

```yaml
# .github/workflows/release.yml
# Build automatico em tag push
# Matrix: macos-latest, windows-latest, ubuntu-latest
# Publica releases no GitHub Releases
# Auto-update via Tauri updater
```

### 8.3 Auto-Update

- Tauri v2 tem updater built-in
- Verifica updates ao abrir a app
- Notificacao discreta: "Nova versao disponivel"
- Download em background, aplica no proximo restart

### 8.4 Distribuicao

| Plataforma | Formato | Canal |
|-----------|---------|-------|
| macOS | .dmg | GitHub Releases |
| Windows | .msi / NSIS .exe | GitHub Releases |
| Linux | .deb / .AppImage | GitHub Releases |

---

## 9. Definicao de Agentes (Dados Estaticos)

```typescript
export const AGENTS = [
  {
    id: 'dev',
    name: 'Dex',
    title: 'Desenvolvedor',
    icon: '💻',
    color: '#3B82F6', // blue
    description: 'Implementa codigo, corrige bugs, refatora',
    commands: [
      { id: 'develop', label: 'Implementar Story', description: 'Pega uma story e implementa o codigo' },
      { id: 'fix', label: 'Corrigir Bug', description: 'Modo rapido para correcoes' },
    ]
  },
  {
    id: 'qa',
    name: 'Quinn',
    title: 'QA / Tester',
    icon: '🧪',
    color: '#10B981', // green
    description: 'Testa qualidade, revisa codigo, valida criterios',
    commands: [
      { id: 'qa-gate', label: 'QA Gate', description: 'Executar gate de qualidade na story' },
      { id: 'qa-loop', label: 'Loop QA', description: 'Ciclo iterativo de review e correcao' },
    ]
  },
  {
    id: 'architect',
    name: 'Aria',
    title: 'Arquiteta',
    icon: '🏛️',
    color: '#8B5CF6', // purple
    description: 'Projeta arquitetura, escolhe tecnologias',
    commands: [
      { id: 'create-full-stack-architecture', label: 'Arquitetura Completa', description: 'Design de sistema fullstack' },
      { id: 'analyze-project-structure', label: 'Analisar Projeto', description: 'Analisa estrutura do projeto' },
    ]
  },
  {
    id: 'pm',
    name: 'Morgan',
    title: 'Product Manager',
    icon: '📊',
    color: '#F59E0B', // amber
    description: 'Gerencia produto, cria epics, define estrategia',
    commands: [
      { id: 'create-epic', label: 'Criar Epic', description: 'Criar novo epic de desenvolvimento' },
      { id: 'execute-epic', label: 'Executar Epic', description: 'Orquestrar execucao do epic' },
    ]
  },
  {
    id: 'po',
    name: 'Pax',
    title: 'Product Owner',
    icon: '✅',
    color: '#EF4444', // red
    description: 'Valida stories, gerencia backlog, prioriza',
    commands: [
      { id: 'validate-story-draft', label: 'Validar Story', description: 'Checklist de 10 pontos' },
    ]
  },
  {
    id: 'sm',
    name: 'River',
    title: 'Scrum Master',
    icon: '📋',
    color: '#06B6D4', // cyan
    description: 'Cria stories, facilita cerimônias',
    commands: [
      { id: 'draft', label: 'Criar Story', description: 'Criar nova story a partir do epic' },
    ]
  },
  {
    id: 'analyst',
    name: 'Alex',
    title: 'Analista',
    icon: '🔍',
    color: '#EC4899', // pink
    description: 'Pesquisa, analise competitiva, brainstorming',
    commands: [
      { id: 'research', label: 'Pesquisar', description: 'Deep research sobre topico' },
    ]
  },
  {
    id: 'data-engineer',
    name: 'Dara',
    title: 'Data Engineer',
    icon: '🗄️',
    color: '#14B8A6', // teal
    description: 'Design de banco, queries, migrations',
    commands: [
      { id: 'design-schema', label: 'Design de Schema', description: 'Projetar schema do banco' },
    ]
  },
  {
    id: 'devops',
    name: 'Gage',
    title: 'DevOps',
    icon: '🚀',
    color: '#F97316', // orange
    description: 'Git push, CI/CD, deploy, releases',
    commands: [
      { id: 'push', label: 'Push para GitHub', description: 'Enviar codigo para o repositorio' },
      { id: 'create-pr', label: 'Criar Pull Request', description: 'Criar PR no GitHub' },
    ]
  },
] as const;
```

---

*Documento gerado para o projeto AIOS Studio v1.0.0*
*Tauri v2 | React 19 | TypeScript | Tailwind CSS v4*

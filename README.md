# AIOS Studio

**Interface grafica cross-platform para Claude Code e AIOS.**

Projetado para pessoas que querem usar o poder do Claude Code e do framework AIOS sem precisar digitar um unico comando no terminal. Botoes no lugar de comandos, portugues no lugar de ingles, visual no lugar de texto.

---

## Visao Geral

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
|  |  | - Sidebar           |  |  |  | - stream_output()    |  |  |
|  |  | - TopBar            |  |  |  +----------------------+  |  |
|  |  | - Content Area      |  |  |                            |  |
|  |  | - Terminal          |  |  |  +----------------------+  |  |
|  |  +---------------------+  |  |  | File System          |  |  |
|  |                           |  |  | - list_dir()         |  |  |
|  |  +---------------------+  |  |  | - read_file()        |  |  |
|  |  | Pages               |  |  |  | - write_file()       |  |  |
|  |  | - Dashboard         |  |  |  +----------------------+  |  |
|  |  | - Agentes           |  |  |                            |  |
|  |  | - Stories           |  |  |  +----------------------+  |  |
|  |  | - Editor .md        |  |  |  | Project Scanner      |  |  |
|  |  | - Configuracoes     |  |  |  | - detect_aios()      |  |  |
|  |  +---------------------+  |  |  | - scan_projects()    |  |  |
|  |                           |  |  +----------------------+  |  |
|  |  +---------------------+  |  |                            |  |
|  |  | State (Zustand)     |  |  +----------------------------+  |
|  |  +---------------------+  |                                  |
|  +---------------------------+                                  |
|                                                                 |
+========================+========+===============================+
                         |        |
                         v        v
                   +-----------+  +-------------+
                   | Claude    |  | File System |
                   | Code CLI  |  | (Projetos)  |
                   +-----------+  +-------------+
```

---

## Como Funciona

```
Usuario clica "Implementar Story"
        |
        v
AIOS Studio traduz em comando CLI
        |
        v
   claude --print "@dev *develop"
        |
        v
Output aparece no terminal embutido
com formatacao visual em tempo real
```

---

## Fluxo do Usuario

```
+----------+     +----------+     +----------+     +----------+
|          |     |          |     |          |     |          |
|  Abrir   +---->+ Escolher +---->+ Executar +---->+   Ver    |
|  Projeto |     |  Agente  |     |  Comando |     | Resultado|
|          |     |          |     |          |     |          |
+----------+     +----------+     +----------+     +----------+
     |                |                |                |
     v                v                v                v
  Seleciona      Grid com 9       Clica no         Terminal
  pasta do      agentes AIOS     botao do         mostra o
  projeto       com icones       comando          output em
  existente     e descricoes     desejado         tempo real
```

---

## Telas

### Dashboard
- Projetos recentes detectados automaticamente
- Acoes rapidas: Abrir Projeto, Agentes, Stories
- Detecta projetos com `.aios-core/` ou `CLAUDE.md`

### Painel de Agentes
Grid visual com os 9 agentes do AIOS:

| Agente | Nome | Funcao |
|--------|------|--------|
| @dev | Dex | Implementa codigo, corrige bugs |
| @qa | Quinn | Testa qualidade, valida criterios |
| @architect | Aria | Projeta arquitetura |
| @pm | Morgan | Gerencia produto, cria epics |
| @po | Pax | Valida stories, gerencia backlog |
| @sm | River | Cria stories |
| @analyst | Alex | Pesquisa e analise |
| @data-engineer | Dara | Database design |
| @devops | Gage | Git push, CI/CD, deploy |

Cada agente tem comandos que viram **botoes clicaveis**. Em vez de digitar `@dev *develop`, voce clica em "Implementar Story".

### Kanban de Stories
Colunas visuais do ciclo de vida:
```
Rascunho -> Pronta -> Em Progresso -> Em Revisao -> Concluida
```

### Editor CLAUDE.md
- Le e salva o CLAUDE.md real do projeto
- Preview visual
- Indicador de alteracoes nao salvas
- Template padrao para novos projetos

### Configuracoes
- Selecao de modelo (Opus 4.6 / Sonnet 4.5 / Haiku 4.5)
- Status dos servidores MCP
- Idioma da interface

---

## Stack Tecnica

| Tecnologia | Versao | Uso |
|-----------|--------|-----|
| **Tauri v2** | 2.x | Framework desktop cross-platform |
| **React** | 19.x | Frontend UI |
| **TypeScript** | 5.x | Type safety |
| **Rust** | stable | Backend nativo (process manager, filesystem) |
| **Tailwind CSS** | 3.x | Estilizacao utility-first |
| **Zustand** | 5.x | State management |
| **Lucide React** | latest | Icones |
| **Vite** | 6.x | Build tool |

### Por que Tauri (e nao Electron)?

| | Tauri v2 | Electron |
|---|---------|----------|
| **Bundle** | ~5-10 MB | ~150-300 MB |
| **RAM idle** | ~30 MB | ~100-200 MB |
| **Startup** | < 1s | 2-5s |
| **Seguranca** | Sandbox Rust | Node.js full access |
| **Backend** | Rust (nativo) | Node.js |

---

## Estrutura do Projeto

```
aios-studio/
├── .github/workflows/        # CI/CD
│   ├── ci.yml                # Lint + typecheck em PRs
│   └── release.yml           # Build Mac/Win/Linux em tags
├── docs/
│   └── architecture.md       # Documento de arquitetura detalhado
├── public/                   # Assets estaticos
├── src/                      # Frontend (React + TypeScript)
│   ├── components/
│   │   ├── agents/           # AgentCard, AgentPanel
│   │   ├── layout/           # AppShell, Sidebar, TopBar
│   │   ├── projects/         # FileExplorer
│   │   ├── terminal/         # TerminalPanel
│   │   └── ui/               # Toast, Spinner, EmptyState
│   ├── hooks/
│   │   └── useClaudeExecution.ts  # Hook de execucao real
│   ├── lib/
│   │   ├── tauri.ts          # Wrappers dos comandos Tauri
│   │   └── utils.ts          # Utilitarios
│   ├── pages/                # Dashboard, Agents, Stories, Editor, Settings
│   ├── stores/               # Zustand stores (project, agent, terminal, toast)
│   ├── types/                # TypeScript types (agent, project, story)
│   ├── App.tsx               # Root component
│   ├── main.tsx              # Entry point
│   └── index.css             # Tailwind + custom styles
├── src-tauri/                # Backend (Rust)
│   ├── src/
│   │   ├── commands/
│   │   │   ├── process.rs    # Executa Claude Code CLI
│   │   │   ├── filesystem.rs # Operacoes de arquivo
│   │   │   └── project.rs    # Scanner de projetos AIOS
│   │   ├── lib.rs            # Tauri app setup
│   │   └── main.rs           # Entry point
│   ├── capabilities/         # Permissoes Tauri
│   ├── Cargo.toml            # Dependencias Rust
│   └── tauri.conf.json       # Configuracao Tauri
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## Comunicacao Frontend <-> Backend

```
React (Frontend)                    Rust (Backend)
     |                                   |
     |--- invoke("run_claude") --------->|
     |                                   |--- spawn("claude", args)
     |                                   |
     |<-- emit("claude-output") ---------|--- stdout streaming
     |<-- emit("claude-output") ---------|
     |<-- emit("claude-output") ---------|
     |                                   |
     |--- invoke("scan_projects") ------>|
     |<-- Vec<ProjectInfo> --------------|--- fs::read_dir()
     |                                   |
     |--- invoke("read_text_file") ----->|
     |<-- String (conteudo) -------------|--- fs::read_to_string()
     |                                   |
     |--- invoke("write_text_file") ---->|
     |<-- Ok(()) -----------------------|--- fs::write()
```

---

## Pre-requisitos

- **Node.js** >= 20
- **Rust** (instalar via [rustup](https://rustup.rs))
- **Claude Code** CLI instalado (`npm install -g @anthropic-ai/claude-code`)
- **AIOS** instalado no projeto (`npx aios-core install`)

### Dependencias por OS

**macOS:**
```bash
xcode-select --install
```

**Ubuntu/Debian:**
```bash
sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
```

**Windows:**
- Visual Studio Build Tools com "Desktop development with C++"
- WebView2 (ja incluso no Windows 11)

---

## Desenvolvimento

```bash
# Clonar
git clone https://github.com/Educacional-academia-lendaria/aios-studio.git
cd aios-studio

# Instalar dependencias
npm install

# Rodar em modo desenvolvimento
npm run tauri dev

# Build para producao
npm run tauri build
```

### Modo desenvolvimento (apenas frontend)

Se quiser rodar so o frontend no browser (sem Tauri):

```bash
npm run dev
# Abre em http://localhost:1420
```

Os comandos Tauri serao simulados com mocks automaticamente.

---

## Build e Distribuicao

### Build local

```bash
# macOS (Universal — Apple Silicon + Intel)
npm run tauri build -- --target universal-apple-darwin

# Windows
npm run tauri build

# Linux
npm run tauri build
```

### CI/CD (GitHub Actions)

O projeto inclui 2 workflows:

| Workflow | Trigger | Funcao |
|----------|---------|--------|
| `ci.yml` | Push/PR em `main` | TypeScript check + Rust check |
| `release.yml` | Tag `v*` | Build Mac/Win/Linux + GitHub Release |

Para criar uma release:

```bash
git tag v0.1.0
git push origin v0.1.0
# GitHub Actions builda e cria a release automaticamente
```

### Formatos de distribuicao

| Plataforma | Formato |
|-----------|---------|
| macOS | `.dmg` (Universal) |
| Windows | `.msi` + `.exe` (NSIS) |
| Linux | `.deb` + `.AppImage` |

---

## Roadmap

- [x] Scaffold inicial (Tauri v2 + React + TS)
- [x] Painel de 9 agentes com comandos visuais
- [x] Kanban de stories
- [x] Editor CLAUDE.md com leitura/escrita real
- [x] Terminal embutido com streaming
- [x] File explorer na sidebar
- [x] Sistema de toast notifications
- [x] CI/CD com GitHub Actions
- [ ] Integracao xterm.js completa
- [ ] Drag-and-drop no Kanban
- [ ] Auto-update via Tauri updater
- [ ] Temas (dark/light)
- [ ] Historico de execucoes
- [ ] Atalhos de teclado
- [ ] Suporte a multiplos projetos simultaneos

---

## Licenca

MIT

---

*Desenvolvido por [Synkra AI](https://github.com/Educacional-academia-lendaria) com Claude Code*

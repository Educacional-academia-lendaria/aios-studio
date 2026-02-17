export interface AgentCommand {
  id: string;
  label: string;
  description: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  commands: AgentCommand[];
}

export const AGENTS: Agent[] = [
  {
    id: "dev",
    name: "Dex",
    title: "Desenvolvedor",
    icon: "Monitor",
    color: "#3B82F6",
    description: "Implementa codigo, corrige bugs, refatora",
    commands: [
      { id: "develop", label: "Implementar Story", description: "Pega uma story e implementa o codigo" },
      { id: "fix", label: "Corrigir Bug", description: "Modo rapido para correcoes" },
    ],
  },
  {
    id: "qa",
    name: "Quinn",
    title: "QA / Tester",
    icon: "FlaskConical",
    color: "#10B981",
    description: "Testa qualidade, revisa codigo, valida criterios",
    commands: [
      { id: "qa-gate", label: "QA Gate", description: "Executar gate de qualidade" },
      { id: "qa-loop", label: "Loop QA", description: "Ciclo iterativo de review e correcao" },
    ],
  },
  {
    id: "architect",
    name: "Aria",
    title: "Arquiteta",
    icon: "Building2",
    color: "#8B5CF6",
    description: "Projeta arquitetura, escolhe tecnologias",
    commands: [
      { id: "create-full-stack-architecture", label: "Arquitetura Completa", description: "Design fullstack do sistema" },
      { id: "analyze-project-structure", label: "Analisar Projeto", description: "Analisa estrutura do projeto" },
    ],
  },
  {
    id: "pm",
    name: "Morgan",
    title: "Product Manager",
    icon: "BarChart3",
    color: "#F59E0B",
    description: "Gerencia produto, cria epics, define estrategia",
    commands: [
      { id: "create-epic", label: "Criar Epic", description: "Criar novo epic de desenvolvimento" },
      { id: "execute-epic", label: "Executar Epic", description: "Orquestrar execucao do epic" },
    ],
  },
  {
    id: "po",
    name: "Pax",
    title: "Product Owner",
    icon: "CheckCircle2",
    color: "#EF4444",
    description: "Valida stories, gerencia backlog, prioriza",
    commands: [
      { id: "validate-story-draft", label: "Validar Story", description: "Checklist de 10 pontos na story" },
    ],
  },
  {
    id: "sm",
    name: "River",
    title: "Scrum Master",
    icon: "ClipboardList",
    color: "#06B6D4",
    description: "Cria stories, facilita cerimonias ageis",
    commands: [
      { id: "draft", label: "Criar Story", description: "Criar nova story a partir do epic" },
    ],
  },
  {
    id: "analyst",
    name: "Alex",
    title: "Analista",
    icon: "Search",
    color: "#EC4899",
    description: "Pesquisa, analise competitiva, brainstorming",
    commands: [
      { id: "research", label: "Pesquisar", description: "Deep research sobre topico" },
    ],
  },
  {
    id: "data-engineer",
    name: "Dara",
    title: "Data Engineer",
    icon: "Database",
    color: "#14B8A6",
    description: "Design de banco, queries, migrations, RLS",
    commands: [
      { id: "design-schema", label: "Design de Schema", description: "Projetar schema do banco de dados" },
    ],
  },
  {
    id: "devops",
    name: "Gage",
    title: "DevOps",
    icon: "Rocket",
    color: "#F97316",
    description: "Git push, CI/CD, deploy, releases",
    commands: [
      { id: "push", label: "Push para GitHub", description: "Enviar codigo para o repositorio" },
      { id: "create-pr", label: "Criar Pull Request", description: "Criar PR no GitHub" },
    ],
  },
];

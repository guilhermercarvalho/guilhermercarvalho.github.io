export type ToolboxLang = 'pt-BR' | 'en';

export interface ToolboxGroup {
  id: string;
  icon:
    | 'code'
    | 'server'
    | 'layout'
    | 'database'
    | 'test'
    | 'container'
    | 'activity'
    | 'wrench'
    | 'sparkles';
  title: Record<ToolboxLang, string>;
  description: Record<ToolboxLang, string>;
  items: string[];
}

/**
 * Stack e ferramentas usadas no dia a dia.
 * Itens sustentados por dois tipos de evidência: uso real no desktop
 * (ActivityWatch, janela de 180 dias) e manifestos/dependências dos projetos
 * em ~/Development (package.json, pyproject.toml, Cargo.toml, compose, CI).
 */
export const toolbox: ToolboxGroup[] = [
  {
    id: 'languages',
    icon: 'code',
    title: { 'pt-BR': 'Linguagens', en: 'Languages' },
    description: {
      'pt-BR': 'O que eu escrevo no dia a dia, do backend ao script de operação.',
      en: 'What I write day to day, from backend to operations scripts.',
    },
    items: [
      'TypeScript',
      'JavaScript',
      'Java',
      'Python',
      'PHP',
      'Go',
      'SQL',
      'Shell',
      'Gherkin',
      'Rust',
    ],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { 'pt-BR': 'Backend', en: 'Backend' },
    description: {
      'pt-BR': 'APIs, autenticação, filas e contratos — a base dos serviços que opero.',
      en: 'APIs, authentication, queues and contracts — the base of the services I operate.',
    },
    items: [
      'Node.js',
      'NestJS',
      'Express',
      'Fastify',
      'Spring Boot',
      'Flask',
      'FastAPI',
      'Prisma',
      'Drizzle',
      'TypeORM',
      'Zod',
      'Passport/JWT',
      'BullMQ',
      'Socket.IO',
    ],
  },
  {
    id: 'frontend',
    icon: 'layout',
    title: { 'pt-BR': 'Frontend', en: 'Frontend' },
    description: {
      'pt-BR': 'Interfaces de produto quando o escopo pede ponta a ponta.',
      en: 'Product interfaces when the scope calls for end-to-end work.',
    },
    items: [
      'React 19',
      'Next.js',
      'Vite',
      'Angular',
      'Tailwind CSS',
      'Radix UI',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'i18next',
      'Docusaurus',
      'Storybook',
    ],
  },
  {
    id: 'data',
    icon: 'database',
    title: { 'pt-BR': 'Dados e mensageria', en: 'Data and messaging' },
    description: {
      'pt-BR': 'Bancos, cache e mensageria que sustentam os fluxos.',
      en: 'Databases, cache and messaging behind the flows.',
    },
    items: [
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'MySQL',
      'SQL Server',
      'Oracle',
      'Firebird',
      'RabbitMQ',
      'Outbox transacional',
      'Idempotência',
      'DLQ',
      'FOR UPDATE SKIP LOCKED',
    ],
  },
  {
    id: 'testing',
    icon: 'test',
    title: { 'pt-BR': 'Testes e qualidade', en: 'Testing and quality' },
    description: {
      'pt-BR': 'Testes que pegam regressão de contrato, integração e carga.',
      en: 'Tests that catch contract, integration and load regressions.',
    },
    items: [
      'Jest',
      'Vitest',
      'Playwright',
      'Cypress',
      'Cucumber.js',
      'Supertest',
      'Testing Library',
      'Testcontainers',
      'Pact',
      'k6',
      'MSW',
      'ESLint',
      'Prettier',
    ],
  },
  {
    id: 'infra',
    icon: 'container',
    title: { 'pt-BR': 'Infra, CI/CD e operação', en: 'Infra, CI/CD and operations' },
    description: {
      'pt-BR': 'Do ambiente local ao deploy, com automação e backup testado.',
      en: 'From local environment to deploy, with automation and tested backups.',
    },
    items: [
      'Docker',
      'Docker Compose',
      'Podman',
      'Swarm',
      'Ansible',
      'OpenTofu (libvirt/KVM)',
      'Caddy',
      'Cloudflare',
      'GitHub Actions',
      'GitLab CI',
      'Turborepo',
      'pnpm',
      'Restic',
      'Flatpak',
      'Linux (i3)',
      'Kubernetes (lab)',
    ],
  },
  {
    id: 'observability',
    icon: 'activity',
    title: { 'pt-BR': 'Observabilidade', en: 'Observability' },
    description: {
      'pt-BR': 'Traces, métricas, logs e SLOs para saber o que está acontecendo.',
      en: 'Traces, metrics, logs and SLOs to know what is happening.',
    },
    items: [
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'Loki',
      'Tempo',
      'Alertmanager',
      'Jaeger',
      'Pino',
    ],
  },
  {
    id: 'workflow',
    icon: 'wrench',
    title: { 'pt-BR': 'Ambiente de trabalho', en: 'Work environment' },
    description: {
      'pt-BR': 'O que fica aberto o dia inteiro: editor, terminal, notas e apoio.',
      en: 'What stays open all day: editor, terminal, notes and support tools.',
    },
    items: [
      'VS Code',
      'Cursor',
      'OpenCode',
      'Obsidian',
      'Super Productivity',
      'KeePassXC',
      'Brave',
      'Firefox',
      'Chromium',
      'XTerm/Terminator',
      'DBeaver',
      'Insomnia',
      'GitHub CLI',
      'OBS Studio',
      'AnyDesk',
    ],
  },
  {
    id: 'ai',
    icon: 'sparkles',
    title: { 'pt-BR': 'IA no fluxo de trabalho', en: 'AI in the workflow' },
    description: {
      'pt-BR': 'Prototipação, revisão e análise de projeto — com revisão humana e testes no fim.',
      en: 'Prototyping, review and project analysis — with human review and tests at the end.',
    },
    items: ['OpenCode', 'DeepSeek', 'Kimi', 'ChatGPT'],
  },
];

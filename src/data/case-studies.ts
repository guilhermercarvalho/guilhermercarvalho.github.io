export type CaseLang = 'pt-BR' | 'en';
export type Localized = Record<CaseLang, string>;
export type LocalizedList = Record<CaseLang, string[]>;

export interface CaseStudyDecision {
  title: Localized;
  detail: Localized;
}

export interface CaseStudyLink {
  label: Localized;
  href: string;
}

export interface CaseStudy {
  id: string;
  tag: Localized;
  title: Localized;
  summary: Localized;
  stack: string[];
  privateNote?: Localized;
  context: Localized;
  constraints: LocalizedList;
  decisions: CaseStudyDecision[];
  results: LocalizedList;
  limits: Localized;
  reflection: Localized;
  links?: CaseStudyLink[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'track-land',
    tag: {
      'pt-BR': 'Sistemas distribuídos',
      en: 'Distributed systems',
    },
    title: {
      'pt-BR': 'Track Land: dois microsserviços, um fluxo inteiro sob falha',
      en: 'Track Land: two microservices, one end-to-end flow under failure',
    },
    summary: {
      'pt-BR':
        'Ordens de serviço e estoque em serviços independentes, integrados apenas por eventos, com outbox transacional, idempotência, DLQ, reconciliação e observabilidade ponta a ponta (traces, métricas e SLOs).',
      en: 'Orders and stock in independent services, integrated only through events, with transactional outbox, idempotency, DLQ, reconciliation and end-to-end observability (traces, metrics and SLOs).',
    },
    stack: [
      'NestJS',
      'PostgreSQL',
      'RabbitMQ',
      'Redis',
      'OpenTelemetry',
      'Pact',
      'Testcontainers',
      'k6',
      'Docker',
      'GitHub Actions',
    ],
    context: {
      'pt-BR':
        'Um fluxo crítico de negócio quebrado em dois serviços: criar uma ordem de serviço, reservar estoque, alocar ou deixar pendente e cancelar. Cada serviço é dono do próprio banco e não existe transação distribuída nem acesso cruzado entre bancos.',
      en: 'A critical business flow split into two services: create a service order, reserve stock, allocate or backorder and cancel. Each service owns its database, with no distributed transaction and no cross-database access.',
    },
    constraints: {
      'pt-BR': [
        'Garantir efeito correto com entrega at-least-once, retries, broker reiniciando e reservas expirando.',
        'Manter os serviços desacoplados mesmo quando um deles fica indisponível por alguns instantes.',
        'Provar qualidade e operação com testes reproduzíveis e observabilidade de verdade, não só logs.',
      ],
      en: [
        'Stay correct under at-least-once delivery, retries, broker restarts and expiring reservations.',
        'Keep services decoupled even when one of them is briefly unavailable.',
        'Prove quality and operations with reproducible tests and real observability, not just logs.',
      ],
    },
    decisions: [
      {
        title: {
          'pt-BR': 'Outbox transacional nos dois serviços',
          en: 'Transactional outbox on both services',
        },
        detail: {
          'pt-BR':
            'O evento é gravado na mesma transação do agregado e publicado depois por um relay. Evita dual-write e perda de evento quando o processo cai entre o commit e o publish. O preço é mais uma tabela, rotina de publicação e limpeza.',
          en: 'The event is written in the same transaction as the aggregate and published later by a relay. This avoids dual-write and lost events when the process dies between commit and publish. The cost is an extra table, relay loop and cleanup.',
        },
      },
      {
        title: {
          'pt-BR': 'Idempotência, DLQ e reconciliação',
          en: 'Idempotency, DLQ and reconciliation',
        },
        detail: {
          'pt-BR':
            'Consumidores deduplicam por chave de evento; falhas permanentes vão para fila morta; uma rotina de reconciliação reenvia o que ficou sem efeito concluído. Sem esse conjunto, mensagem reprocessada duplica reserva ou falha some em silêncio.',
          en: 'Consumers deduplicate by event key; permanent failures go to a dead-letter queue; a reconciliation routine replays work that never reached a completed effect. Without this set, a redelivery duplicates a reservation or a failure disappears silently.',
        },
      },
      {
        title: {
          'pt-BR': 'Concorrência segura sem lock global',
          en: 'Safe concurrency without a global lock',
        },
        detail: {
          'pt-BR':
            'Seleção de linhas com FOR UPDATE SKIP LOCKED combinada com advisory lock por ordem de serviço permite vários workers sem processar a mesma linha duas vezes. Trade-off: mais contenção no banco e necessidade de observar tempo de espera.',
          en: 'Row selection with FOR UPDATE SKIP LOCKED combined with an advisory lock per service order lets multiple workers run without processing the same row twice. Trade-off: more database contention and a need to watch wait time.',
        },
      },
      {
        title: {
          'pt-BR': 'Qualidade como gate de entrega',
          en: 'Quality as a delivery gate',
        },
        detail: {
          'pt-BR':
            'Contratos Pact entre os serviços, integração com Testcontainers, E2E e gate de performance noturno com k6 rodam em pipelines separados. Aumenta o tempo de pipeline e a manutenção dos testes, mas pega regressão de contrato antes de virar incidente.',
          en: 'Pact contracts between services, Testcontainers integration tests, E2E and a nightly k6 performance gate run in separate pipelines. It increases pipeline time and test maintenance, but catches contract regressions before they become incidents.',
        },
      },
    ],
    results: {
      'pt-BR': [
        '31 arquivos de teste unitário e contratos Pact nos dois serviços, cobertura de linhas de ~95% e 4 pipelines no GitHub Actions: CI, E2E, performance noturna e CD para o GHCR.',
        'Reservas com três estados (reservada, pendente, expirada) e concorrência segura sob carga; outbox, idempotência, DLQ, reconciliação e expiração funcionando de ponta a ponta.',
        'RBAC com escopo por cliente, rotação de refresh token com detecção de reuso, auditoria persistente e API versionada com Idempotency-Key.',
        'OpenTelemetry com traces, Prometheus/Grafana, SLOs, Alertmanager, Loki e correlação por request id; OpenAPI/Swagger em cada serviço.',
        'Manutenção contínua: changelog 0.2.2 com overrides de semver para corrigir ReDoS, 11 PRs do Dependabot integrados e 0 advisories no pnpm audit.',
      ],
      en: [
        '31 unit test files and Pact contracts across both services, ~95% line coverage and 4 GitHub Actions pipelines: CI, E2E, nightly performance and CD to GHCR.',
        'Three-state reservations (reserved, pending, expired) and safe concurrency under load; outbox, idempotency, DLQ, reconciliation and expiry working end to end.',
        'Client-scoped RBAC, refresh-token rotation with reuse detection, persistent audit trail and a versioned API with Idempotency-Key.',
        'OpenTelemetry traces, Prometheus/Grafana, SLOs, Alertmanager, Loki and request-id correlation; OpenAPI/Swagger on each service.',
        'Ongoing maintenance: 0.2.2 changelog with semver overrides to fix a ReDoS, 11 Dependabot PRs merged and 0 advisories in pnpm audit.',
      ],
    },
    limits: {
      'pt-BR':
        'É um laboratório de arquitetura, não um sistema com tráfego real de produção. As próximas evoluções naturais são testes de caos/particionamento de rede, políticas de retry mais explícitas e automação de replay da DLQ com métricas de convergência.',
      en: 'This is an architecture lab, not a system with real production traffic. Natural next steps are chaos/network-partition tests, more explicit retry policies and automated DLQ replay with convergence metrics.',
    },
    reflection: {
      'pt-BR':
        'Se recomeçasse, escreveria ADRs junto com as decisões em vez de só documentá-las no README no final, e adicionaria cenários de falha de infraestrutura desde o início para validar o comportamento sob partição de rede, não apenas sob broker reiniciando.',
      en: 'If I started over, I would write ADRs alongside the decisions instead of documenting them only in the README at the end, and add infrastructure failure scenarios from day one to validate behavior under network partitions, not only broker restarts.',
    },
    links: [
      {
        label: {
          'pt-BR': 'Repositório',
          en: 'Repository',
        },
        href: 'https://github.com/guilhermercarvalho/technical-test_track-land',
      },
      {
        label: {
          'pt-BR': 'Guia do avaliador',
          en: 'Evaluator guide',
        },
        href: 'https://github.com/guilhermercarvalho/technical-test_track-land/wiki/Guia-do-Avaliador',
      },
    ],
  },
  {
    id: 'saas-multi-tenant',
    tag: {
      'pt-BR': 'Produto, full stack e operação',
      en: 'Product, full stack and operations',
    },
    title: {
      'pt-BR': 'SaaS multi-tenant: agendamento, billing e operação enxuta',
      en: 'Multi-tenant SaaS: scheduling, billing and lean operations',
    },
    summary: {
      'pt-BR':
        'Produto completo com API, site, booking público, dashboard, admin e billing: multi-tenant, trial e cobrança por assinatura, com operação em uma VPS, storage externo e backup com restore testado.',
      en: 'A complete product with API, website, public booking, dashboard, admin and billing: multi-tenant, trial and subscription billing, with operations on a single VPS, external storage and a tested backup restore.',
    },
    stack: [
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'Next.js',
      'TypeScript',
      'Docker Compose',
      'Caddy',
      'Cloudflare',
      'Restic',
    ],
    privateNote: {
      'pt-BR': 'Implementação privada; estudo de caso sanitizado, sem dados de clientes ou credenciais.',
      en: 'Private implementation; sanitized case study without customer data or credentials.',
    },
    context: {
      'pt-BR':
        'SaaS multi-tenant para pequenos estabelecimentos, com agenda e disponibilidade, página pública de agendamento, dashboard, painel administrativo, planos e cobrança. O objetivo era entregar o produto inteiro — não só a API — com operação simples e custo baixo. O foco deste estudo é a arquitetura, o produto e as decisões técnicas por trás dele.',
      en: 'A multi-tenant SaaS for small businesses, with scheduling and availability, a public booking page, dashboard, admin panel, plans and billing. The goal was to ship the whole product — not just the API — with simple operations and low cost. This study focuses on the architecture, the product and the technical decisions behind it.',
    },
    constraints: {
      'pt-BR': [
        'Equipe mínima e custo de infraestrutura baixo, com foco em operação simples.',
        'Isolamento multi-tenant e ciclo de vida de assinatura claros: trial, carência e bloqueio.',
        'Cobrir produto, site, marketing e operação sem transformar a infraestrutura em outro produto.',
      ],
      en: [
        'Tiny team and low infrastructure cost, with a focus on simple operations.',
        'Clear multi-tenant isolation and subscription lifecycle: trial, grace period and blocking.',
        'Cover product, website, marketing and operations without turning infrastructure into a second product.',
      ],
    },
    decisions: [
      {
        title: {
          'pt-BR': 'Uma VPS com Docker Compose em vez de Kubernetes',
          en: 'One VPS with Docker Compose instead of Kubernetes',
        },
        detail: {
          'pt-BR':
            'Caddy na borda, Cloudflare à frente e containers para API, web, Postgres e Redis. Escolhi simplicidade operacional e custo previsível para um MVP; o trade-off explícito é não ter HA nem failover automático, por isso backup, restore testado e runbooks fazem parte do desenho.',
          en: 'Caddy at the edge, Cloudflare in front and containers for API, web, Postgres and Redis. I chose operational simplicity and predictable cost for an MVP; the explicit trade-off is no HA or automatic failover, so backups, tested restores and runbooks are part of the design.',
        },
      },
      {
        title: {
          'pt-BR': 'Cobrança de assinatura separada dos pagamentos',
          en: 'Subscription charge separated from payments',
        },
        detail: {
          'pt-BR':
            'SubscriptionCharge representa o ciclo da assinatura do SaaS; Payment representa o fluxo de pagamentos do produto. Separar os modelos evita misturar receita recorrente com movimento de atendimentos e deixa claro o que é status de assinatura e o que é comprovante financeiro. O custo é mais estados e transições para testar.',
          en: 'SubscriptionCharge represents the SaaS subscription cycle; Payment represents the product payment flow. Splitting the models avoids mixing recurring revenue with service transactions and makes it clear what is subscription state versus a financial receipt. The cost is more states and transitions to test.',
        },
      },
      {
        title: {
          'pt-BR': 'Recibo assinado com token separado do registro',
          en: 'Signed receipt with a token separate from the record',
        },
        detail: {
          'pt-BR':
            'O comprovante tem um token próprio de verificação, separado do identificador interno do atendimento. Quem valida o recibo não precisa conhecer a chave interna nem acessar o painel; o trade-off é mais um segredo para versionar e rotacionar com cuidado.',
          en: 'The receipt has its own verification token, separate from the internal service record id. Whoever validates a receipt does not need the internal key nor access to the admin panel; the trade-off is another secret to manage and rotate carefully.',
        },
      },
      {
        title: {
          'pt-BR': 'Mídia e backup fora do VPS',
          en: 'Media and backups outside the VPS',
        },
        detail: {
          'pt-BR':
            'Uploads e backups ficam em storage externo, com restic e restore testado. A VPS pode ser recriada sem perder dados nem depender do mesmo disco; em troca, há latência de rede, custo de saída e dependência de um provedor de storage.',
          en: 'Uploads and backups live in external storage, with restic and a tested restore. The VPS can be recreated without losing data or depending on the same disk; in exchange, there is network latency, egress cost and dependency on a storage provider.',
        },
      },
      {
        title: {
          'pt-BR': 'MRR e break-even visíveis no admin',
          en: 'MRR and break-even visible in the admin',
        },
        detail: {
          'pt-BR':
            'O painel normaliza a receita mensal para planos anuais e cruza com custos recorrentes para mostrar break-even. É uma visão gerencial para acompanhar precificação e fluxo de pagamentos, não contabilidade formal; a decisão reforça a visão de produto e custo desde o início.',
          en: 'The admin normalizes monthly revenue for annual plans and compares it with recurring costs to show break-even. It is a management view to track pricing and payment flow, not formal accounting; the decision reinforces a product and cost mindset from the start.',
        },
      },
    ],
    results: {
      'pt-BR': [
        'API NestJS/Prisma/PostgreSQL/Redis e web Next.js com site, booking público, dashboard, admin, tema, i18n e componentes compartilhados.',
        'Cerca de 1.200 testes de API e 168 de web, além de E2E, migrations, seed multi-vertical e seed via API.',
        'Operação com Docker Compose, Caddy, Cloudflare, storage externo, restic com restore testado, healthchecks, métricas e runbooks de deploy, domínio e rotação de segredos.',
        'Produto com planos, trial/carência/bloqueio, cobrança com comprovante, painel de custos e break-even, onboarding, landing, SEO e UTM.',
      ],
      en: [
        'NestJS/Prisma/PostgreSQL/Redis API and a Next.js web app with website, public booking, dashboard, admin, theme, i18n and shared components.',
        'Around 1,200 API tests and 168 web tests, plus E2E, migrations, multi-vertical seed and API-driven seed.',
        'Operations with Docker Compose, Caddy, Cloudflare, external storage, restic with tested restore, healthchecks, metrics and runbooks for deploy, domain and secret rotation.',
        'Product with plans, trial/grace/blocking, billing with receipts, cost and break-even panel, onboarding, landing page, SEO and UTM.',
      ],
    },
    limits: {
      'pt-BR':
        'Sem HA nem on-call; integrações oficiais de mensageria e emissão fiscal ainda não ativas; gateway de pagamento em sandbox/mock. Próximos passos técnicos: endurecer operação, ampliar testes de carga e revisar os runbooks.',
      en: 'No HA or on-call; official messaging and invoicing integrations are not active yet; payment gateway in sandbox/mock. Technical next steps: harden operations, expand load testing and review the runbooks.',
    },
    reflection: {
      'pt-BR':
        'Eu teria escrito ADRs curtos desde o primeiro mês, em vez de deixar decisões fortes só no código e nos runbooks, e teria fatiado a entrega em partes menores, com testes de carga e observabilidade desde o primeiro fluxo crítico. A parte técnica envelheceu bem; a lição foi documentar decisões e validar hipóteses técnicas mais cedo.',
      en: 'I would have written short ADRs from the first month instead of leaving strong decisions only in code and runbooks, and I would have split delivery into smaller pieces, with load tests and observability from the first critical flow. The technical side aged well; the lesson was to document decisions and validate technical hypotheses earlier.',
    },
  },
  {
    id: 'legacy-integration',
    tag: {
      'pt-BR': 'Integração e modernização de legado',
      en: 'Legacy integration and modernization',
    },
    title: {
      'pt-BR': 'Integração com legado: modernizar sem parar a operação',
      en: 'Legacy integration: modernizing without stopping operations',
    },
    summary: {
      'pt-BR':
        'Ponte HTTP desacoplada, fila idempotente e automação controlada para evoluir um sistema legado em produção sem código-fonte, com regras de negócio enterradas no binário e em relatórios.',
      en: 'A decoupled HTTP bridge, idempotent queue and controlled automation to evolve a production legacy system with no source code, whose business rules live inside the binary and reports.',
    },
    stack: [
      'NestJS',
      'PostgreSQL',
      'Drizzle',
      'Zod',
      'Turborepo',
      'FastAPI',
      'Docker',
      'Testcontainers',
    ],
    privateNote: {
      'pt-BR': 'Implementação privada; estudo de caso sanitizado, sem dados de clientes ou credenciais.',
      en: 'Private implementation; sanitized case study without customer data or credentials.',
    },
    context: {
      'pt-BR':
        'Sistema legado em produção, com aplicação desktop em Windows e banco relacional grande, sem código-fonte disponível e com regras de negócio embutidas no binário e em relatórios. Era preciso integrar novos fluxos e automatizar operações repetitivas sem interromper a operação nem expor dados.',
      en: 'A production legacy system with a Windows desktop application and a large relational database, no available source code, and business rules embedded in the binary and reports. The goal was to integrate new flows and automate repetitive operations without interrupting the business or exposing data.',
    },
    constraints: {
      'pt-BR': [
        'Sem código-fonte do legado e sem janela de parada para reescrever o sistema.',
        'Regras de negócio espalhadas entre binário, banco e relatórios; descoberta de schema precisava ser validada em ambiente isolado.',
        'Operação repetitiva de interface legada sem API oficial; qualquer automação precisava ser idempotente e observável.',
      ],
      en: [
        'No legacy source code and no downtime window to rewrite the system.',
        'Business rules spread across binary, database and reports; schema discovery had to be validated in an isolated environment.',
        'Repetitive legacy UI operation with no official API; any automation had to be idempotent and observable.',
      ],
    },
    decisions: [
      {
        title: {
          'pt-BR': 'Ponte HTTP desacoplada em vez de acesso direto ao banco',
          en: 'Decoupled HTTP bridge instead of direct database access',
        },
        detail: {
          'pt-BR':
            'O novo sistema fala com uma ponte HTTP que isola schema, regras e detalhes do legado. Isso cria um contrato explícito e permite validar payloads, mas adiciona um salto de rede e uma camada a manter — escolha deliberada para não acoplar o domínio novo ao banco legado.',
          en: 'The new system talks to an HTTP bridge that isolates the legacy schema, rules and details. This creates an explicit contract and enables payload validation, but adds a network hop and a layer to maintain — a deliberate choice to keep the new domain decoupled from the legacy database.',
        },
      },
      {
        title: {
          'pt-BR': 'Fila idempotente no PostgreSQL com FOR UPDATE SKIP LOCKED',
          en: 'Idempotent queue in PostgreSQL with FOR UPDATE SKIP LOCKED',
        },
        detail: {
          'pt-BR':
            'Tarefas de integração entram em uma fila no próprio Postgres, consumida por workers com SKIP LOCKED e chave de idempotência. Evita um broker novo só para o volume atual e garante retry seguro; o trade-off é pressão no banco e necessidade de monitorar fila e limpeza.',
          en: 'Integration jobs go into a queue in PostgreSQL itself, consumed by SKIP LOCKED workers with an idempotency key. It avoids adding a new broker just for the current volume and guarantees safe retries; the trade-off is database pressure and the need to monitor queue and cleanup.',
        },
      },
      {
        title: {
          'pt-BR': 'Fonte simulada e fonte real intercambiáveis',
          en: 'Interchangeable mock and real sources',
        },
        detail: {
          'pt-BR':
            'O adaptador aceita uma fonte simulada ou o banco legado real atrás da mesma interface. Permite desenvolver e testar sem tocar produção, ao custo de manter duas implementações e garantir paridade de contrato com testes.',
          en: 'The adapter accepts a mock source or the real legacy database behind the same interface. It allows development and testing without touching production, at the cost of maintaining two implementations and ensuring contract parity through tests.',
        },
      },
      {
        title: {
          'pt-BR': 'Automação controlada onde não existe API',
          en: 'Controlled automation where there is no API',
        },
        detail: {
          'pt-BR':
            'Um worker isolado opera a interface legada e um agente FastAPI coordena a execução; relatórios legados são exportados para PDF. É o caminho pragmático para destravar a operação sem esperar uma API que não vai existir, mas é a parte mais frágil: exige validação E2E, timeouts e cuidado com mudanças de layout.',
          en: 'An isolated worker operates the legacy UI and a FastAPI agent coordinates execution; legacy reports are exported to PDF. It is the pragmatic path to unblock operations without waiting for an API that will not exist, but it is the most fragile part: it requires E2E validation, timeouts and care with layout changes.',
        },
      },
      {
        title: {
          'pt-BR': 'Monorepo e validação compartilhada',
          en: 'Monorepo and shared validation',
        },
        detail: {
          'pt-BR':
            'API em NestJS com Drizzle, PostgreSQL e Zod dentro de um monorepo Turborepo, separando o domínio novo do legado e compartilhando configuração e contratos. O ganho é consistência entre pacotes; o custo é disciplina de fronteiras e pipeline de build.',
          en: 'NestJS API with Drizzle, PostgreSQL and Zod inside a Turborepo monorepo, separating the new domain from legacy and sharing configuration and contracts. The gain is consistency across packages; the cost is boundary discipline and build pipeline maintenance.',
        },
      },
    ],
    results: {
      'pt-BR': [
        'Ponte HTTP e API nova funcionando com endpoints de integração e contratos validados entre o domínio novo e o legado.',
        'Fila idempotente com retry seguro, troca entre fonte simulada e banco legado real, e automações de operação repetitiva rodando em ambiente isolado.',
        'Descoberta de schema documentada, validação em bancos/ambientes isolados, testes E2E e Testcontainers, e fluxos operacionais documentados.',
        'Exportação de relatórios legados para PDF integrada ao fluxo, eliminando passos manuais da operação.',
      ],
      en: [
        'HTTP bridge and new API working with integration endpoints and validated contracts between the new domain and legacy.',
        'Idempotent queue with safe retries, switching between mock source and real legacy database, and repetitive-operation automations running in an isolated environment.',
        'Documented schema discovery, validation in isolated databases/environments, E2E and Testcontainers tests, and documented operational flows.',
        'Legacy report export to PDF integrated into the flow, removing manual operational steps.',
      ],
    },
    limits: {
      'pt-BR':
        'A automação de interface depende do comportamento do sistema legado e precisa de monitoramento e validação contínuos; o próximo passo é reduzir essa superfície conforme contratos mais estáveis forem possíveis. O código e os detalhes do ambiente permanecem privados.',
      en: 'UI automation depends on legacy behavior and needs continuous monitoring and validation; the next step is reducing that surface as more stable contracts become possible. Code and environment details remain private.',
    },
    reflection: {
      'pt-BR':
        'Eu teria começado por um mapa de regras e ADRs curtos para registrar o que foi descoberto sobre o legado, além de um teste de contrato mais forte entre a ponte e o novo domínio. A maior lição foi que modernização de legado é tanto engenharia de contrato e operação quanto código novo.',
      en: 'I would have started with a rules map and short ADRs to capture what was discovered about legacy, plus a stronger contract test between the bridge and the new domain. The biggest lesson was that legacy modernization is as much contract and operations engineering as new code.',
    },
  },
  {
    id: 'stremio-rivulet',
    tag: {
      'pt-BR': 'Open source e sistemas Linux',
      en: 'Open source and Linux systems',
    },
    title: {
      'pt-BR': 'Stremio Linux shell e Rivulet Engine: corrigindo o que eu uso',
      en: 'Stremio Linux shell and Rivulet Engine: fixing what I use',
    },
    summary: {
      'pt-BR':
        'Dois bugs que atrapalhavam meu próprio fluxo no Linux: a tela apagando durante a reprodução no Stremio em X11 e a UI web do Rivulet Engine em branco atrás do /proxy. Correções pequenas, cirúrgicas e testadas, com PR upstream em revisão e release no fork.',
      en: 'Two bugs that got in my own way on Linux: the screen blanking during playback in Stremio on X11, and the Rivulet Engine web UI going blank behind /proxy. Small, surgical, tested fixes, with an upstream PR under review and a release in my fork.',
    },
    stack: ['Rust', 'X11', 'libXss', 'Flatpak', 'Go', 'CSP', 'HLS'],
    context: {
      'pt-BR':
        'Uso Stremio e Rivulet Engine no dia a dia no Linux. No Stremio, o pedido de inibição de idle via desktop portal nem sempre é implementado no X11 (por exemplo no i3), então a tela apagava ou bloqueava durante o vídeo. No Rivulet Engine, o proxy legado servia a UI web do Stremio na mesma origem, mas o CSP de sandbox bloqueava a execução de scripts e deixava a janela em branco.',
      en: 'I use Stremio and Rivulet Engine day to day on Linux. In Stremio, the desktop portal Inhibit request is not always implemented on X11 (for example on i3), so the screen could blank or lock during video playback. In Rivulet Engine, the legacy proxy served the Stremio web UI as a same-origin document, but the sandbox CSP blocked script execution and left the window blank.',
    },
    constraints: {
      'pt-BR': [
        'Manter a inibição via portal para Wayland e desktops que a implementam, sem quebrar o comportamento existente.',
        'Não adicionar novas permissões ao Flatpak e usar apenas bibliotecas já presentes no runtime.',
        'No Rivulet, preservar o isolamento dos demais destinos do proxy em vez de afrouxar a política de CSP inteira.',
      ],
      en: [
        'Keep portal-based inhibition for Wayland and desktops that implement it, without breaking existing behavior.',
        'Add no new Flatpak permissions and rely only on libraries already present in the runtime.',
        'In Rivulet, preserve the isolation of other proxy targets instead of loosening the whole CSP policy.',
      ],
    },
    decisions: [
      {
        title: {
          'pt-BR': 'Fallback X11 com XScreenSaverSuspend',
          en: 'X11 fallback with XScreenSaverSuspend',
        },
        detail: {
          'pt-BR':
            'A extensão MIT-SCREEN-SAVER suspende protetor de tela e DPMS enquanto a conexão X11 está ativa. Carrego libX11 e libXss dinamicamente com libloading, seguro o Display* durante o playback e libero em enable_idling()/drop; o servidor X também libera se o processo sair. O portal continua sendo chamado, então Wayland e desktops compatíveis não mudam. O custo é mais um caminho específico de X11 para manter e testar.',
          en: 'The MIT-SCREEN-SAVER extension suspends the screen saver and the DPMS timer while the X11 connection is alive. I load libX11 and libXss dynamically with libloading, hold the Display* during playback and release it on enable_idling()/drop; the X server also releases it if the process exits. The portal request is still performed, so Wayland and compatible desktops are unchanged. The cost is another X11-specific path to maintain and test.',
        },
      },
      {
        title: {
          'pt-BR': 'CSP cirúrgica no /proxy',
          en: 'Surgical CSP at /proxy',
        },
        detail: {
          'pt-BR':
            'A correção mantém nosniff para a origem WEB_UI_LOCATION e remove só o CSP de sandbox dessa origem configurada, que precisa rodar como documento same-origin da UI. Os outros destinos do proxy continuam isolados. O trade-off é uma exceção explícita na política, documentada em docs/PROXY.md e docs/SECURITY.md e coberta por teste dos headers de segurança.',
          en: 'The fix keeps nosniff for the configured WEB_UI_LOCATION origin and omits only the sandbox CSP for that origin, which must run as a same-origin UI document. Other proxy targets stay sandboxed. The trade-off is an explicit exception in the policy, documented in docs/PROXY.md and docs/SECURITY.md and covered by security-header tests.',
        },
      },
      {
        title: {
          'pt-BR': 'Correções pequenas e isoladas, cada uma no seu branch',
          en: 'Small, isolated fixes, each on its own branch',
        },
        detail: {
          'pt-BR':
            'No Stremio, o PR #208 concentra a inibição de idle; o branch fix/x11-idle-and-render traz duas correções separadas: display X11 nativo para o libmpv (caminho de decodificação por hardware) e página de retry no webview quando o carregamento falha. No Rivulet, a correção de proxy virou release no fork. O custo é acompanhar o upstream em branches e forks; o ganho é escopo pequeno para revisar e menor risco de regressão.',
          en: 'In Stremio, PR #208 holds the idle-inhibition change; branch fix/x11-idle-and-render adds two separate fixes: a native X11 display for libmpv (hardware-decoding path) and a retry page in the webview when loading fails. In Rivulet, the proxy fix shipped as a fork release. The cost is tracking upstream across branches and forks; the gain is a small reviewable scope and lower regression risk.',
        },
      },
    ],
    results: {
      'pt-BR': [
        'Stremio/stremio-linux-shell#208 aberto com 1 commit, 3 arquivos (+129/−3): cargo fmt/clippy, build Flatpak em release e teste em Linux Mint, i3 e X11; o portal continua ativo e o fallback é liberado ao pausar/parar ou encerrar.',
        'Branch pública fix/x11-idle-and-render com display X11 nativo para o libmpv (+14/−5 em Cargo/libmpv) e página de retry no webview (+58).',
        'Fork do Rivulet Engine: commit 8b93a6b (+112/−3 em 4 arquivos, incluindo testes de headers de segurança) e release v0.38.2-rivulet.1 em 27/12/2026.',
      ],
      en: [
        'Stremio/stremio-linux-shell#208 open with 1 commit, 3 files (+129/−3): cargo fmt/clippy, Flatpak release build and testing on Linux Mint, i3 and X11; the portal remains active and the fallback is released on pause/stop or exit.',
        'Public branch fix/x11-idle-and-render with a native X11 display for libmpv (+14/−5 in Cargo/libmpv) and a webview retry page (+58).',
        'Rivulet Engine fork: commit 8b93a6b (+112/−3 across 4 files, including security-header tests) and release v0.38.2-rivulet.1 on 2026-12-27.',
      ],
    },
    limits: {
      'pt-BR':
        'O PR #208 ainda está em revisão e o patch do Rivulet não foi enviado upstream: o release é apenas do fork. O fallback de tela acesa cobre X11; no Wayland a inibição continua dependendo do portal. As mudanças de render/webview foram validadas manualmente e ainda não têm suíte automatizada.',
      en: 'PR #208 is still under review and the Rivulet patch was not sent upstream: the release is fork-only. The wake-lock fallback covers X11; on Wayland inhibition still depends on the portal. The render/webview changes were manually validated and do not have an automated suite yet.',
    },
    reflection: {
      'pt-BR':
        'Pequenos bugs de sistema operacional foram um bom exercício de leitura de código alheio, validação manual e escopo: a maior parte do tempo foi entender o ciclo de vida da conexão X11 e o comportamento do proxy, não escrever o patch. Se repetisse, levaria um teste automatizado para o caminho de inibição desde o início, mesmo que fosse um teste de integração simples.',
      en: 'Small operating-system bugs were a good exercise in reading someone else’s code, manual validation and scoping: most of the time went into understanding the X11 connection lifecycle and proxy behavior, not writing the patch. If I did it again, I would add an automated test for the inhibition path from the start, even a simple integration test.',
    },
    links: [
      {
        label: {
          'pt-BR': 'PR no Stremio #208',
          en: 'Stremio PR #208',
        },
        href: 'https://github.com/Stremio/stremio-linux-shell/pull/208',
      },
      {
        label: {
          'pt-BR': 'Release do Rivulet no fork',
          en: 'Rivulet fork release',
        },
        href: 'https://github.com/guilhermercarvalho/rivulet-engine/releases/tag/v0.38.2-rivulet.1',
      },
    ],
  },
];

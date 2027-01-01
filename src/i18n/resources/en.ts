export default {
  translation: {
    site: {
      title: 'Guilherme Carvalho · Senior Software Engineer',
      description:
        'Portfolio of Guilherme Carvalho, senior software engineer focused on TypeScript/Node.js backend: distributed systems, monorepos and legacy modernization, with observability and production operations.',
    },
    navigation: {
      work: 'Projects',
      stack: 'Toolbox',
      contributions: 'Open Source',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      line1: 'TypeScript backend',
      line2: 'for production',
      line3: 'systems.',
      pitch:
        'Distributed systems, monorepos and legacy modernization — with explicit contracts, observability and operations to stay correct when a message is duplicated, the broker goes down or a reservation expires.',
      availability: 'Senior · open to remote roles · UTC-3',
      cta1: 'View projects',
      cta2: 'Contact',
      cta3: 'Download CV',
      location: 'Based in',
      remote: 'Remote worldwide',
      stack: 'Core stack',
      connect: 'Connect',
      available: 'Open for conversations',
    },
    work: {
      title: 'Selected projects',
      viewCode: 'Code',
      viewDemo: 'Demo',
      loadError: 'Failed to load projects. Please try again later.',
      cards: {
        trackland: {
          title: 'Track Land',
          description:
            'Two microservices with their own databases, integrated through events, with transactional outbox, idempotency and DLQ.',
        },
        simulator: {
          title: 'Producer–Consumer',
          description:
            'Monorepo with a Flask/Socket.IO API, React frontend and a standalone browser demo with manual step mode, metrics and didactic explanations.',
        },
      },
    },
    contributions: {
      title: 'Open Source contributions',
      subtitle: 'Recent pull requests of mine merged into repositories I do not own.',
      viewPr: 'View PR',
    },
    posts: {
      title: 'Recent posts',
      subtitle: 'Recent writing on software engineering, distributed systems and what I learn while building.',
      read: 'Read post',
      viewAll: 'View all posts',
    },
    cases: {
      title: 'Case studies',
      subtitle: 'Context, decisions, trade-offs and limits behind the projects — not a feature list without justification.',
      open: 'View case study',
      context: 'Context',
      constraints: 'Constraints',
      decisions: 'Decisions and trade-offs',
      results: 'Results',
      limits: 'Limits and next steps',
      reflection: 'What I would do differently',
    },
    toolbox: {
      title: 'Toolbox',
      subtitle:
        'What I actually use day to day — from the editor and terminal to the dependencies that show up in my projects.',
      method:
        'List built from my real desktop usage (ActivityWatch, last 180 days) and the manifests of my repositories.',
    },
    about: {
      title: 'About Me',
      text: 'Senior software engineer with 5+ years of experience focused on TypeScript/Node.js/NestJS backend. I build and operate production systems with PostgreSQL, RabbitMQ and Redis, handling what usually breaks: idempotency, transactional outbox, dead letters, reconciliation and contracts. I work with Turborepo/pnpm monorepos and with legacy integration and modernization — HTTP bridges, idempotent queues and controlled automation where no API exists. I also work with React and with operations on Docker/Ansible, using tests that actually catch regressions: Testcontainers, Pact and k6.',
      experienceTitle: 'Experience',
      educationLabel: 'Education',
      languagesLabel: 'Languages',
      recommendations: 'View recommendations on LinkedIn',
      cvCta: 'Download full CV',
    },
    now: {
      title: 'Now',
      focusLabel: 'Focus',
      focus: 'Distributed systems, monorepos and legacy modernization.',
      buildingLabel: 'Building',
      building:
        'The Track Land lab (0.2.2 security maintenance), the Producer–Consumer interactive demo, an open PR in the Stremio Linux shell (#208) and a Rivulet Engine fork release (v0.38.2-rivulet.1).',
      writingLabel: 'Writing',
      writing:
        'Recent posts on opt-in Git hooks with Lefthook, Nextcloud/LibreSign setup checks, SSRF and the event loop in JobNavigator, X11 screen inhibition and an overview of open-source PRs.',
    },
    contact: {
      title: 'Get in touch',
      invite: 'Have a project in mind or want to chat? Pick whichever channel you prefer.',
      whatsappMessage: 'Hi Guilherme! I saw your portfolio and would like to chat.',
      whatsappCta: 'Start a chat',
      cvCta: 'Download CV (PDF)',
    },
    cookies: {
      message:
        'I use Google Analytics to understand how the site is used. Nothing loads before you accept.',
      policy: 'Cookie policy',
      policyUrl: '/cookies-en.html',
      accept: 'Accept analytics',
      reject: 'Essential only',
      bannerLabel: 'Cookie preferences',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy',
      privacyUrl: '/privacy-en.html',
      cookies: 'Cookies',
      cookiesUrl: '/cookies-en.html',
      terms: 'Terms',
      termsUrl: '/terms-en.html',
      settings: 'Cookie preferences',
    },
  },
};

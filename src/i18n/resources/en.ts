export default {
  translation: {
    site: {
      title: 'Guilherme Carvalho · Software Engineer',
      description:
        'Portfolio of Guilherme Carvalho, software engineer working end to end across backend, full stack, DevOps and architecture: distributed systems, TypeScript/NestJS, React, PostgreSQL, RabbitMQ, Docker and observability.',
    },
    navigation: {
      work: 'Projects',
      contributions: 'Open Source',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      line1: 'Software engineer',
      line2: 'backend, full stack',
      line3: 'and DevOps.',
      pitch:
        'End-to-end architecture, development and operations: services that stay correct when a message is duplicated, the broker goes down or a reservation expires.',
      availability: 'Open to remote roles · UTC-3',
      cta1: 'View projects',
      cta2: 'Contact',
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
            'Interactive concurrency simulator: queueing, blocking and backpressure visible in real time.',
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
    about: {
      title: 'About Me',
      text: 'I work end to end on production systems, connecting architecture, backend, frontend, DevOps and operations. On the backend, I build distributed services in TypeScript/NestJS, Java and Python on top of PostgreSQL and RabbitMQ, handling what usually breaks in production: idempotency, transactional outbox, dead letters, reconciliation and contracts. In DevOps, I work with containers, CI/CD, Linux and reproducible environments; in observability, with OpenTelemetry, Prometheus/Grafana and SLOs. I also build interfaces in React, TypeScript and Tailwind and use tests that actually catch regressions: Testcontainers, Pact and k6. Architecture is the thread connecting these layers: data, messaging, deployment and operations designed together.',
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

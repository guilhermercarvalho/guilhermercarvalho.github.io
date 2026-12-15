export default {
  translation: {
    site: {
      title: 'Guilherme Carvalho · Backend Engineer',
      description:
        'Portfolio of Guilherme Carvalho, backend engineer specialized in distributed systems: TypeScript/NestJS, PostgreSQL, RabbitMQ and observability.',
    },
    navigation: {
      work: 'Projects',
      contributions: 'Open Source',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      line1: 'Backend engineer',
      line2: 'for distributed',
      line3: 'systems.',
      pitch:
        'Services that stay correct when a message is duplicated, the broker goes down or a reservation expires.',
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
      text: "I build distributed systems in TypeScript/NestJS on top of PostgreSQL and RabbitMQ, handling what usually breaks in production: idempotency, transactional outbox, dead letters and reconciliation. I like services that are observable — OpenTelemetry, Prometheus/Grafana and SLOs — and tests that actually catch regressions: Testcontainers, Pact contracts and k6 performance gates. I also build the interface when the product calls for it: React, TypeScript and Tailwind.",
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

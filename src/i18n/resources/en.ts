export default {
  translation: {
    navigation: {
      work: 'Work',
      contributions: 'Open Source',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      line1: 'Crafting digital',
      line2: 'experiences',
      line3: 'with code.',
      role: 'Backend Engineer',
      cta1: 'View work',
      cta2: 'Contact',
      location: 'Based in',
      remote: 'Remote worldwide',
      stack: 'Core stack',
      connect: 'Connect',
      available: 'Open for collaborations',
    },
    work: {
      title: 'Selected Work',
      view: 'View Project',
      loadError: 'Failed to load projects. Please try again later.',
      proj1: {
        title: 'Track Land',
        desc: 'Order and stock microservices integrated through events, with transactional outbox and idempotency.',
      },
      proj2: {
        title: 'Personal Portfolio',
        desc: 'Bilingual site built with React, Vite and Tailwind, light/dark themes and automated deploys via GitHub Actions.',
      },
      proj3: {
        title: 'Producer-Consumer',
        desc: 'Interactive concurrency simulation around a bounded buffer.',
      },
      proj4: {
        title: 'RESTful Student API',
        desc: 'REST API with Swagger documentation for student management.',
      },
    },
    contributions: {
      title: 'Open Source contributions',
      subtitle: 'Recent pull requests of mine merged into repositories I do not own.',
      viewPr: 'View PR',
    },
    about: {
      title: 'About Me',
      text: "I build distributed systems in TypeScript/NestJS on top of PostgreSQL and RabbitMQ, handling what usually breaks in production: idempotency, transactional outbox, dead letters and reconciliation. I like services that are observable — OpenTelemetry, Prometheus/Grafana and SLOs — and tests that actually catch regressions: Testcontainers, Pact contracts and k6 performance gates. I also build the interface when the product calls for it: React, TypeScript and Tailwind.",
    },
    contact: {
      title: 'Get in touch',
      talk: "Let's talk",
      invite:
        'Have a project in mind or want to chat? Feel free to reach out.',
      whatsappMessage: 'Hi Guilherme! I saw your portfolio and would like to chat.',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Error sending. Please try again.',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      privacyUrl: '/privacy-en.html',
    },
  },
};

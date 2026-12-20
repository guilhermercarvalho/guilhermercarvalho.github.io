import { Person } from "../types/person";

export const person: Person = {
  name: 'Guilherme Carvalho',
  role: {
    'pt-BR': 'Engenheiro de Software Sênior · Backend TypeScript/Node.js',
    en: 'Senior Software Engineer · Backend TypeScript/Node.js'
  },
  description: {
    'pt-BR': 'Backend TypeScript/Node.js com foco em sistemas distribuídos, monorepo e modernização de legado — do contrato à operação em produção.',
    en: 'TypeScript/Node.js backend focused on distributed systems, monorepos and legacy modernization — from contract to production operations.'
  },
  social: {
    github: 'https://github.com/guilhermercarvalho',
    linkedin: 'https://www.linkedin.com/in/guilhermercarvalho/'
  },
  location: {
    city: 'Franca',
    state: 'São Paulo',
    countryCode: 'BR',
    country: {
      'pt-BR': 'Brasil',
      en: 'Brazil'
    }
  },
  contact: {
    email: 'dev.gcarvalho@gmail.com'
  },
  sites: {
    portfolio: 'https://guilhermercarvalho.github.io',
    blog: 'https://guilhermercarvalho.github.io/blog'
  },
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
};

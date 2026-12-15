import { Person } from "../types/person";

export const person: Person = {
  name: 'Guilherme Carvalho',
  role: {
    'pt-BR': 'Engenheiro de Software · Backend, Full Stack, DevOps & Arquitetura',
    en: 'Software Engineer · Backend, Full Stack, DevOps & Architecture'
  },
  description: {
    'pt-BR': 'Engenheiro de software com atuação de ponta a ponta — backend, full stack, DevOps e arquitetura — do desenho do sistema à operação em produção.',
    en: 'Software engineer working end to end — backend, full stack, DevOps and architecture — from system design to production operations.'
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
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || '5511999999999').replace(/\D/g, '')
};

import { Person } from "../types/person";

export const person: Person = {
  name: 'Guilherme Carvalho',
  role: {
    'pt-BR': 'Engenheiro de Software · Backend, Full Stack & DevOps',
    en: 'Software Engineer · Backend, Full Stack & DevOps'
  },
  description: {
    'pt-BR': 'Engenheiro de software com visão de produto, operação e arquitetura — sistemas distribuídos, integração e modernização de legado.',
    en: 'Software engineer with a product, operations and architecture mindset — distributed systems, integration and legacy modernization.'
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

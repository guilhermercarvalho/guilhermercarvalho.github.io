import { Person } from "../types/person";

export const person: Person = {
  name: 'Guilherme Carvalho',
  role: {
    'pt-BR': 'Engenheiro Backend',
    en: 'Backend Engineer'
  },
  description: {
    'pt-BR': 'Engenheiro backend especializado em sistemas distribuídos — do desenho do serviço à observabilidade em produção.',
    en: 'Backend engineer specialized in distributed systems — from service design to observability in production.'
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

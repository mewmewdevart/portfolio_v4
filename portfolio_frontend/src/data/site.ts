import type { ExperienceItem, NavItem, SkillGroup, SocialLink } from '../types'

const DEFAULT_SITE_URL = 'https://portfolio-mewmew-v4.vercel.app'
const envSiteUrl = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : undefined

/** Canonical public origin (without trailing slash). */
export const SITE_URL = (envSiteUrl || DEFAULT_SITE_URL).replace(/\/+$/, '')

/** Global site configuration. */
export const siteConfig = {
  name: 'Larissa Cristina Benedito',
  shortName: 'MewMewDevArt',
  brandName: 'MewMewDevArt',
  role: 'Frontend Software Developer',
  location: 'São Paulo, Brasil',
  email: 'mewmewdevart@gmail.com',
  url: SITE_URL,
  defaultOgImage: '/image_profile.png',
  resumeUrl: '/curriculo.pdf',
} as const

export const navItems: NavItem[] = [
  { label: 'Sobre mim', href: '/#inicio' },
  { label: 'Desenvolvimento', href: '/#desenvolvimento' },
  { label: 'Design', href: '/#design' },
  { label: 'OSS', href: '/#oss' },
  // { label: 'Blog', href: '/#blog' }, // Pausado temporariamente
]

export const mascotMessages = [
  'Olá! Sou a Larissa, Dev Frontend na F1RST (Santander).',
  'Construo interfaces que funcionam para todo mundo.',
  'Escrevi o 1º guia oficial de SEO/AEO do Santander Global!',
  'Vim do Design de Jogos, então penso em interfaces como experiências.',
] as const

export const profile = {
  bio: [
    'Construo aplicações web acessíveis, rápidas e escaláveis para produtos bancários e corporativos, do componente do Design System aos Core Web Vitals.',
    'Hoje evoluo o Portal do Desenvolvedor BaaS do Santander na F1RST. Amo criar e transformar ideias em experiências interativas e acessíveis.',
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Tecnologias',
    items: ['React', 'Angular', 'TypeScript', 'RxJS', 'Module Federation', 'HTML5/CSS3', 'Tailwind CSS', 'REST', 'Linguagem C'],
  },
  {
    label: 'Qualidade',
    items: ['WCAG / NBR 17225', 'Core Web Vitals', 'SEO/AEO', 'Secure by Design', 'Testes E2E', 'Migração (Mainframe/Gravity)'],
  },
  {
    label: 'Design',
    items: ['Design Systems', 'Figma', 'UX/UI', 'Web Design', 'Motion Design'],
  },
  {
    label: 'Atuação',
    items: ['Engenharia Frontend', 'Arquitetura Web', 'Institucionais', 'Dashboards', 'BaaS', 'Marketplaces'],
  },
  // {
  //   label: 'Multiskill',
  //   items: ['Linguagem C', 'Pixel Art', 'Game Design', 'IA Aplicada', 'Legados (Gravity/Mainframe)'],
  // },
]

/** Três últimos cargos (fonte: perfil do LinkedIn), do mais recente para o mais antigo. */
export const experiences: ExperienceItem[] = [
  {
    id: 'f1rst',
    period: 'jul 2025 — hoje',
    role: 'Engenheira de Software Frontend Pleno',
    organization: 'F1RST Digital Services (Santander)',
    location: 'São Paulo',
    workMode: 'Híbrido',
    summary: 'Evoluo o Portal do Desenvolvedor BaaS com microfrontends em Angular. Escrevi a primeira documentação de SEO/AEO do Santander Global e criei ferramentas de auditoria de acessibilidade.',
    details: [
      'Criação da primeira documentação técnica oficial de SEO/AEO do Santander Global.',
      'Microfrontends com Module Federation para auditoria de acessibilidade (WCAG / ABNT NBR 17225) e validações Pixel Perfect.',
      'Aplicações modulares em Angular e TypeScript alinhadas ao Design System corporativo, com Secure by Design e Core Web Vitals.',
      'Programa Gravity: migração de fluxos legados de Mainframe com Control-M, ESCWA e ALMA.',
    ],
    tags: ['Angular', 'TypeScript', 'RxJS', 'Module Federation', 'WCAG'],
    current: true,
  },
  {
    id: 'mewmew-frontend',
    period: 'dez 2024 — jun 2025',
    role: 'Web Designer',
    organization: 'MewMew',
    location: 'São Paulo',
    workMode: 'Remoto',
    summary: 'Desenhei no Figma e construí landing pages, portfólios e plataformas web para clientes, da concepção à entrega, com SEO e WCAG desde o início.',
    details: [
      'Interfaces interativas, acessíveis (W3C / WCAG) e otimizadas para performance e SEO.',
      'Wireframes e protótipos no Figma alinhando UX/UI aos objetivos de cada projeto.',
      'Colaboração direta com lideranças de Marketing, designers UX/UI e equipes estratégicas.',
    ],
    tags: ['React', 'TypeScript', 'WordPress', 'Figma'],
    badge: 'Freelancer',
  },
  {
    id: 'clarke-energia',
    period: 'mar 2024 — set 2024',
    role: 'Engenheira de Software Júnior',
    organization: 'Clarke Energia',
    location: 'São Paulo',
    workMode: 'Remoto',
    summary: 'Entreguei o novo site institucional, componentes da FotonUI e telas do Marketplace, com testes e2e em Cypress e revisão de código em equipe remota.',
    details: [
      'Interfaces e funcionalidades para o Marketplace, a biblioteca FotonUI (Design System) e o site institucional 2024.',
      'Implementações com React, Radix UI e Tailwind CSS seguindo o Design System definido no Figma.',
      'Testes end-to-end com Cypress, pair programming e revisões de código.',
    ],
    tags: ['React', 'Tailwind CSS', 'GraphQL', 'Cypress'],
  },
]

/** Graduações e formação técnica (fonte: perfil do LinkedIn), da mais recente para a mais antiga. */
export const education: ExperienceItem[] = [
  {
    id: 'fiap',
    period: 'jan 2026 — dez 2027',
    role: 'CST em Web Design',
    organization: 'FIAP',
    location: 'São Paulo',
    summary: 'Curso Superior de Tecnologia em Web Design.',
    details: ['Global Solution e Enterprise Challenge: Mutirão, Khipu e Aurora.'],
    tags: ['Web Design', 'UX/UI', 'Front-end'],
    current: true,
  },
  {
    id: '42sp',
    period: 'ago 2022 — jan 2024',
    role: 'Engenharia de Software',
    organization: '42 São Paulo',
    summary: 'Linguagem C, Unix e aprendizado entre pares.',
    details: [
      'Projetos do Common Core: libft, ft_printf, get_next_line, pipex, so_long e Born2beroot.',
      'Metodologia peer-to-peer, sem professores, com revisão de código entre estudantes.',
    ],
    tags: ['Linguagem C', 'Unix'],
  },
  {
    id: 'impacta',
    period: 'jan 2019 — dez 2020',
    role: 'CST em Design de Games Digitais',
    organization: 'Faculdade Impacta Tecnologia',
    location: 'São Paulo',
    summary: 'Curso Superior de Tecnologia em Design de Games Digitais.',
    details: [],
    tags: ['Game Design', 'Design'],
  },
]

export const socialLinks: SocialLink[] = [
  { network: 'github', label: 'GitHub', url: 'https://github.com/mewmewdevart' },
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mewmewdevart/' },
  { network: 'codepen', label: 'CodePen', url: 'https://codepen.io/mewmewdevart' },
  { network: 'behance', label: 'Behance', url: 'https://www.behance.net/mewmewdevart' },
]

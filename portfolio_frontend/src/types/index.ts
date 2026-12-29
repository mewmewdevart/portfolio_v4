export interface NavItem {
  label: string
  href: `/#${string}`
}

export interface ExperienceItem {
  id: string
  /** Ex.: "jul 2025 — hoje". */
  period: string
  role: string
  organization: string
  location?: string
  /** Formato de trabalho, exibido como selo ao lado da empresa. */
  workMode?: 'Híbrido' | 'Remoto' | 'Presencial' | 'Hybrid' | 'Remote' | 'On-site'
  /** Frase curta sempre visível, mesmo com o item fechado. */
  summary: string
  details: string[]
  tags: string[]
  /** Selo escuro exibido antes das tags (ex.: "Freelancer"). */
  badge?: string
  current?: boolean
}

export interface SkillGroup {
  label: string
  items: string[]
}

export type ProjectRole =
  | 'Design'
  | 'Design System'
  | 'UX/UI'
  | 'Pixel Art'
  | 'Game Design'
  | 'Animação'
  | 'Front-end'
  | 'Arquitetura'
  | 'Acessibilidade'
  | 'Back-end'

export type SectionTone = 'muted' | 'white'

/**
 * Entrance effect of a section title:
 * - roll: each letter rolls vertically into place (replays on hover)
 * - wipe: a dark band sweeps across to reveal the title
 * - drop: letters bounce in one by one
 */
export type TitleEffect = 'roll' | 'wipe' | 'drop'

export type ProjectCategory = 'web' | 'design' | 'sistemas' | 'oss' | 'blog'

export type ShowcaseSectionId = 'desenvolvimento' | 'design' | 'oss' | 'blog'

export type ProjectKind = 'Trabalho' | 'Desafio' | 'Comunidade' | 'Estudo'

export type MoodboardSpan = 'full' | 'large' | 'wide' | 'medium' | 'compact'

export interface ProjectGalleryItem {
  src: string
  alt: string
  titulo?: string
  legenda?: string
  span?: MoodboardSpan
}

/** Número de destaque exibido na ficha do case (ex.: { valor: "300+", rotulo: "projetos inscritos" }). */
export interface ProjectResult {
  valor: string
  rotulo: string
}

/** Imagem contextual exibida dentro de uma decisão do case. */
export interface ProjectDecisionImage {
  src: string
  alt: string
  legenda?: string
}

/** Uma decisão do case: o que estava em jogo, o que foi considerado e o que foi escolhido. */
export interface ProjectDecision {
  titulo: string
  contexto?: string
  alternativas?: string[]
  escolha: string
  imagem?: ProjectDecisionImage
}

/** Link externo complementar exibido na barra lateral do case (ex.: assistente ou repositório relacionado). */
export interface ProjectExternalLink {
  label: string
  url: string
  tipo?: 'demo' | 'codigo'
}

export type ProjectToolIconId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'figma'
  | 'webcomponents'
  | 'nodejs'
  | 'express'
  | 'gemini'
  | 'react'
  | 'typescript'
  | 'vite'
  | 'tailwind'
  | 'xstate'
  | 'vitest'
  | 'i18next'
  | 'pwa'
  | 'aistudio'
  | 'antigravity'

export interface ProjectToolItem {
  icone: ProjectToolIconId
  nome: string
  detalhe?: string
}

export interface ProjectToolGroup {
  grupo: string
  itens: ProjectToolItem[]
}

export interface ProjectJsonEntry {
  id: string
  categoria: ProjectCategory
  tipo: ProjectKind
  destaque?: boolean
  /** Posição fixa na home (campo `ordem` do .md). Sem ela, vale a regra por tipo. */
  ordem?: number
  selo?: string
  formato?: string
  slug?: string
  banner: string
  bannerAlt: string
  bannerTablet?: string
  bannerTabletAlt?: string
  bannerMobile?: string
  bannerMobileAlt?: string
  galeria?: ProjectGalleryItem[]
  titulo: string
  subtitulo: string
  contexto?: string
  /** Papel da autora no projeto (ex.: "Design autoral no Figma"). */
  papel?: string
  /** IDs de projetos relacionados (ex.: outra versão do mesmo projeto). */
  relacionados?: string[]
  ano?: string
  descricao?: string[]
  destaques?: string[]
  /** Case: o problema ou desafio que o projeto resolve. */
  problema?: string | string[]
  /** Case: decisões tomadas, com alternativas consideradas e a escolha final. */
  decisoes?: ProjectDecision[]
  /** Case: números de resultado exibidos em destaque na página do projeto. */
  resultados?: ProjectResult[]
  /** Case: aprendizados e o que faria diferente. */
  reflexao?: string[]
  skills: string[]
  linkCodigo: string
  linkProjeto: string
  linksExtras?: ProjectExternalLink[]
  ferramentas?: ProjectToolGroup[]
}

/** Projetos lidos de content/<pasta>/*.md, já agrupados por seção do site. */
export type ProjectsBySection = Record<ShowcaseSectionId, ProjectJsonEntry[]>

export interface ShowcaseItem {
  id: string
  slug: string
  categoria: ProjectCategory
  tipo: ProjectKind
  featured?: boolean
  order?: number
  awardBadge?: string
  format?: string
  title: string
  subtitle: string
  context?: string
  role?: string
  relatedIds: string[]
  year?: string
  description: string[]
  highlights: string[]
  problem?: string | string[]
  decisions: ProjectDecision[]
  results: ProjectResult[]
  reflection: string[]
  skills: string[]
  caption: string
  url: string
  linkCodigo?: string
  linkProjeto?: string
  extraLinks: ProjectExternalLink[]
  toolGroups: ProjectToolGroup[]
  image?: string
  imageLabel?: string
  tabletImage?: string
  tabletImageLabel?: string
  mobileImage?: string
  mobileImageLabel?: string
  gallery: ProjectGalleryItem[]
}

export interface ShowcaseSectionConfig {
  id: ShowcaseSectionId
  title: string
  subtitle: string
  effect: TitleEffect
  tone: SectionTone
  items: ShowcaseItem[]
  /** Total de projetos na seção (quando maior que `items.length`, exibe o botão "Ver mais"). */
  totalCount?: number
}

export type SocialNetwork = 'github' | 'linkedin' | 'behance' | 'figma' | 'codepen'

export interface SocialLink {
  network: SocialNetwork
  label: string
  url: string
}

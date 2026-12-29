import type {
  ProjectCategory,
  ProjectJsonEntry,
  ProjectKind,
  ProjectsBySection,
  ShowcaseItem,
  ShowcaseSectionConfig,
  ShowcaseSectionId,
} from '../types'
// Gerado a partir de content/<pasta>/*.md (veja scripts/projects-content.ts e content/README.md).
import rawProjects from 'virtual:projects'

const projectsData: ProjectsBySection = rawProjects

export const MAX_SECTION_ITEMS = 6

const KIND_PRIORITY: Record<ProjectKind, number> = {
  Trabalho: 0,
  Desafio: 1,
  Comunidade: 2,
  Estudo: 3,
}

function toSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const mapProjectToShowcaseItem = (entry: ProjectJsonEntry): ShowcaseItem => {
  const fallbackGallery = entry.banner ? [{ src: entry.banner, alt: entry.bannerAlt || entry.titulo }] : []
  const gallery = (entry.galeria && entry.galeria.length > 0 ? entry.galeria : fallbackGallery).slice(0, 6)

  return {
    id: entry.id,
    slug: entry.slug?.trim() || toSlug(entry.titulo) || entry.id,
    categoria: entry.categoria,
    tipo: entry.tipo,
    featured: Boolean(entry.destaque),
    order: entry.ordem,
    awardBadge: entry.selo || undefined,
    format: entry.formato,
    title: entry.titulo,
    subtitle: entry.subtitulo,
    context: entry.contexto,
    role: entry.papel || undefined,
    relatedIds: entry.relacionados ?? [],
    year: entry.ano,
    description: entry.descricao ?? [],
    highlights: entry.destaques ?? [],
    problem: entry.problema || undefined,
    decisions: entry.decisoes ?? [],
    results: entry.resultados ?? [],
    reflection: entry.reflexao ?? [],
    skills: entry.skills,
    caption: entry.skills.length > 0 ? entry.skills.join(', ') : entry.subtitulo,
    url: entry.linkProjeto || entry.linkCodigo || '#',
    linkCodigo: entry.linkCodigo || undefined,
    linkProjeto: entry.linkProjeto || undefined,
    extraLinks: entry.linksExtras ?? [],
    toolGroups: entry.ferramentas ?? [],
    image: entry.banner || undefined,
    imageLabel: entry.bannerAlt || entry.titulo,
    tabletImage: entry.bannerTablet || undefined,
    tabletImageLabel: entry.bannerTabletAlt || undefined,
    mobileImage: entry.bannerMobile || undefined,
    mobileImageLabel: entry.bannerMobileAlt || undefined,
    gallery,
  }
}

export function prioritizeShowcaseItems(items: ShowcaseItem[]): ShowcaseItem[] {
  return [...items].sort((a, b) => {
    // Quem tem `ordem` no .md vem primeiro, na ordem definida; o resto segue a regra por tipo.
    const orderA = a.order ?? Number.POSITIVE_INFINITY
    const orderB = b.order ?? Number.POSITIVE_INFINITY
    if (orderA !== orderB) return orderA - orderB
    const kindDiff = KIND_PRIORITY[a.tipo] - KIND_PRIORITY[b.tipo]
    if (kindDiff !== 0) return kindDiff
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  })
}

export const sectionLabels: Record<ProjectCategory, string> = {
  web: 'Web',
  design: 'Design',
  sistemas: 'Sistemas',
  oss: 'OSS',
  blog: 'Blog',
}

export const showcaseSectionTitles: Record<ShowcaseSectionId, string> = {
  desenvolvimento: 'Desenvolvimento',
  design: 'Design',
  oss: 'OSS',
  blog: 'Blog',
}

/** Maps a project's underlying category to its public showcase section ID. */
export function getSectionIdForCategory(category: ProjectCategory): ShowcaseSectionId {
  if (category === 'web' || category === 'sistemas') {
    return 'desenvolvimento'
  }
  return category
}

export type SectionMetaMap = Record<ShowcaseSectionId, { title: string; subtitle: string }>

const DEFAULT_SECTION_META: SectionMetaMap = {
  desenvolvimento: {
    title: 'Desenvolvimento',
    subtitle: 'Projetos web e de software',
  },
  design: {
    title: 'Design',
    subtitle: 'Interfaces e identidade visual',
  },
  oss: {
    title: 'OSS',
    subtitle: 'Código aberto e comunidade',
  },
  blog: {
    title: 'Blog',
    subtitle: 'Artigos, conquistas e experimentos',
  },
}

/** Constrói todas as seções ativas a partir de um conjunto de projetos e textos de seção (usado pelo i18n dinâmico). */
export function buildAllShowcaseSections(
  data: ProjectsBySection,
  meta: SectionMetaMap = DEFAULT_SECTION_META,
): ShowcaseSectionConfig[] {
  return [
    {
      id: 'desenvolvimento',
      title: meta.desenvolvimento.title,
      subtitle: meta.desenvolvimento.subtitle,
      effect: 'wipe',
      tone: 'muted',
      items: prioritizeShowcaseItems(data.desenvolvimento.map(mapProjectToShowcaseItem)),
    },
    {
      id: 'design',
      title: meta.design.title,
      subtitle: meta.design.subtitle,
      effect: 'wipe',
      tone: 'white',
      items: prioritizeShowcaseItems(data.design.map(mapProjectToShowcaseItem)),
    },
    {
      id: 'oss',
      title: meta.oss.title,
      subtitle: meta.oss.subtitle,
      effect: 'wipe',
      tone: 'muted',
      items: prioritizeShowcaseItems(data.oss.map(mapProjectToShowcaseItem)),
    },
  ]
}

export function buildHomeShowcaseSections(sections: ShowcaseSectionConfig[]): ShowcaseSectionConfig[] {
  return sections.map((section) => ({
    ...section,
    items: section.items.slice(0, MAX_SECTION_ITEMS),
    totalCount: section.items.length,
  }))
}

/** Todas as seções ativas com a lista completa de projetos priorizados (usada em `/projetos` e no `llms.txt`). */
export const allShowcaseSections: ShowcaseSectionConfig[] = buildAllShowcaseSections(projectsData)

/** Seções da Home, limitadas a `MAX_SECTION_ITEMS` (6) cards por seção, mantendo `totalCount` para o botão "Ver mais". */
export const showcaseSections: ShowcaseSectionConfig[] = buildHomeShowcaseSections(allShowcaseSections)

/** Todos os projetos ativos (incluindo os que aparecem além dos 6 primeiros da Home). */
export const allProjects: ShowcaseItem[] = allShowcaseSections.flatMap((section) => section.items)

export function getProjectById(id: string, projects: ShowcaseItem[] = allProjects): ShowcaseItem | undefined {
  return projects.find((project) => project.id === id)
}

/** IDs e slugs antigos; mantidos para que links antigos (/projeto/<id> e /projetos/<slug-antigo>) abram na URL canônica. */
const LEGACY_PROJECT_IDS: Record<string, string> = {
  // IDs do antigo projects.json
  'web-f1rst-santander': 'santander-portal-desenvolvedor',
  'web-clarke-energia': 'clarke-energia-institucional',
  'web-retro-portfolio': 'google-dev-retro-os-challenge',
  'web-mutirao-gs-2026': 'fiap-mutirao-citizen-tech',
  'web-khipu-guaraci': 'fiap-khipu-vr-code-arena',
  'web-aurora-fiap': 'fiap-aurora-people-analytics',
  'web-sue-the-real': 'sue-the-real-website',
  'design-mutirao': 'fiap-mutirao-design-system',
  'design-mewmewdevart-brand': 'mewmewdevart-brand-guideline',
  'oss-42csstober': '42sp-csstober-css-art',
  'oss-42sp-dojos-gatinho': '42sp-dojo-css-gatinho',
  // Slugs anteriores (antes da padronização <origem>-<nome>-<contexto>)
  'one-beat-min': 'sue-the-real-website',
  'hit-it-back': 'sue-the-real-website',
  'sue-the-real': 'sue-the-real-website',
  'clarke-energia': 'clarke-energia-institucional',
  'retro-os': 'google-dev-retro-os-challenge',
  'aurora-people-analytics': 'fiap-aurora-people-analytics',
  'mutirao-citizen-tech': 'fiap-mutirao-citizen-tech',
  'khipu-guaraci': 'fiap-khipu-vr-code-arena',
  'mutirao-design-system': 'fiap-mutirao-design-system',
  '42csstober': '42sp-csstober-css-art',
  'dojo-css-gatinho': '42sp-dojo-css-gatinho',
  'diretriz-seo-aeo': 'santander-diretriz-seo-aeo',
  'retro-portfolio-article': 'dev-retro-os-artigo',
}

export function getProjectBySlugOrId(slugOrId: string): ShowcaseItem | undefined {
  const key = LEGACY_PROJECT_IDS[slugOrId] ?? slugOrId
  return allProjects.find((project) => project.slug === key || project.id === key)
}

export function getRelatedProjects(project: ShowcaseItem, limit = 3): ShowcaseItem[] {
  return allProjects.filter((item) => item.categoria === project.categoria && item.id !== project.id).slice(0, limit)
}

export function getAdjacentProjects(
  id: string,
  projects: ShowcaseItem[] = allProjects,
): { prev: ShowcaseItem | null; next: ShowcaseItem | null } {
  const index = projects.findIndex((project) => project.id === id)
  if (index === -1) return { prev: null, next: null }
  if (projects.length < 2) return { prev: null, next: null }
  // Circular, so the last case still points readers to another project instead of a dead end.
  const count = projects.length
  return {
    prev: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  }
}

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

export const showcaseSections: ShowcaseSectionConfig[] = [
  {
    id: 'desenvolvimento',
    title: 'Desenvolvimento',
    subtitle: 'Projetos web e de software',
    effect: 'wipe',
    tone: 'muted',
    items: prioritizeShowcaseItems(projectsData.desenvolvimento.map(mapProjectToShowcaseItem)).slice(
      0,
      MAX_SECTION_ITEMS,
    ),
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Interfaces e identidade visual',
    effect: 'wipe',
    tone: 'white',
    items: prioritizeShowcaseItems(projectsData.design.map(mapProjectToShowcaseItem)).slice(0, MAX_SECTION_ITEMS),
  },
  {
    id: 'oss',
    title: 'OSS',
    subtitle: 'Código aberto e comunidade',
    effect: 'wipe',
    tone: 'muted',
    items: prioritizeShowcaseItems(projectsData.oss.map(mapProjectToShowcaseItem)).slice(0, MAX_SECTION_ITEMS),
  },
  // Pausado temporariamente: manutenção da seção de Blog suspensa
  // {
  //   id: 'blog',
  //   title: 'Blog',
  //   subtitle: 'Artigos, conquistas e experimentos',
  //   effect: 'wipe',
  //   tone: 'white',
  //   items: projectsData.blog.map(mapProjectToShowcaseItem),
  // },
]

/** Active projects rendered across the showcase sections (capped at the top items per section). */
export const allProjects: ShowcaseItem[] = showcaseSections.flatMap((section) => section.items)

export function getProjectById(id: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.id === id)
}

/** IDs do antigo projects.json; mantidos para que links antigos (/projeto/<id>) continuem abrindo. */
const LEGACY_PROJECT_IDS: Record<string, string> = {
  'web-f1rst-santander': 'santander-portal-desenvolvedor',
  'web-clarke-energia': 'clarke-energia',
  'web-retro-portfolio': 'retro-os',
  'web-mutirao-gs-2026': 'mutirao-citizen-tech',
  'web-khipu-guaraci': 'khipu-guaraci',
  'web-aurora-fiap': 'aurora-people-analytics',
  'web-sue-the-real': 'sue-the-real',
  'design-mutirao': 'mutirao-design-system',
  'design-mewmewdevart-brand': 'mewmewdevart-brand-guideline',
  'oss-42csstober': '42csstober',
  'oss-42sp-dojos-gatinho': 'dojo-css-gatinho',
}

export function getProjectBySlugOrId(slugOrId: string): ShowcaseItem | undefined {
  const key = LEGACY_PROJECT_IDS[slugOrId] ?? slugOrId
  return allProjects.find((project) => project.slug === key || project.id === key)
}

export function getRelatedProjects(project: ShowcaseItem, limit = 3): ShowcaseItem[] {
  return allProjects.filter((item) => item.categoria === project.categoria && item.id !== project.id).slice(0, limit)
}

export function getAdjacentProjects(id: string): { prev: ShowcaseItem | null; next: ShowcaseItem | null } {
  const index = allProjects.findIndex((project) => project.id === id)
  if (index === -1) return { prev: null, next: null }
  if (allProjects.length < 2) return { prev: null, next: null }
  // Circular, so the last case still points readers to another project instead of a dead end.
  const count = allProjects.length
  return {
    prev: allProjects[(index - 1 + count) % count],
    next: allProjects[(index + 1) % count],
  }
}

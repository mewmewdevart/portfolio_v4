import type {
  ProjectCategory,
  ProjectJsonEntry,
  ProjectKind,
  ProjectsJson,
  ShowcaseItem,
  ShowcaseSectionConfig,
  ShowcaseSectionId,
} from '../types'
import rawProjects from './projects.json'

const projectsData = rawProjects as ProjectsJson

export const PROJECT_KINDS: readonly ProjectKind[] = ['Trabalho', 'Desafio', 'Comunidade', 'Estudo']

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
    image: entry.banner || undefined,
    imageLabel: entry.bannerAlt || entry.titulo,
    tabletImage: entry.bannerTablet || undefined,
    tabletImageLabel: entry.bannerTabletAlt || undefined,
    mobileImage: entry.bannerMobile || undefined,
    mobileImageLabel: entry.bannerMobileAlt || undefined,
    gallery,
  }
}

export const allProjects: ShowcaseItem[] = (['web', 'design', 'sistemas', 'oss' /* , 'blog' */] as const).flatMap((category) =>
  projectsData[category].map(mapProjectToShowcaseItem),
)

export const sectionLabels: Record<ProjectCategory, string> = {
  web: 'Web',
  design: 'Design',
  sistemas: 'Sistemas',
  oss: 'OSS',
  blog: 'Blog',
}

export const sectionBreadcrumbLabels: Record<ShowcaseSectionId, string> = {
  desenvolvimento: 'Projetos Desenvolvidos',
  design: 'Projetos de Design',
  oss: 'Projetos OSS',
  blog: 'Blog',
}

/** Maps a project's underlying category to its public showcase section ID. */
export function getSectionIdForCategory(category: ProjectCategory): ShowcaseSectionId {
  if (category === 'web' || category === 'sistemas') {
    return 'desenvolvimento'
  }
  return category
}

/** Resolves a section route ID, keeping legacy `/secoes/web` and `/secoes/sistemas` working. */
export function resolveSectionTarget(id: string): { sectionId: ShowcaseSectionId; defaultCategory?: ProjectCategory } | null {
  if (id === 'web' || id === 'sistemas') {
    return { sectionId: 'desenvolvimento', defaultCategory: id }
  }
  const section = showcaseSections.find((item) => item.id === id)
  return section ? { sectionId: section.id } : null
}

export function getProjectById(id: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.id === id)
}

export function getProjectBySlugOrId(slugOrId: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.slug === slugOrId || project.id === slugOrId)
}

export function getSectionById(id: string): ShowcaseSectionConfig | undefined {
  const target = resolveSectionTarget(id)
  if (!target) return undefined
  return showcaseSections.find((section) => section.id === target.sectionId)
}

export function prioritizeShowcaseItems(items: ShowcaseItem[]): ShowcaseItem[] {
  return [...items].sort((a, b) => {
    const kindDiff = KIND_PRIORITY[a.tipo] - KIND_PRIORITY[b.tipo]
    if (kindDiff !== 0) return kindDiff
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  })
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

export const showcaseSections: ShowcaseSectionConfig[] = [
  {
    id: 'desenvolvimento',
    title: 'Desenvolvimento',
    subtitle: 'Aplicações web, softwares e scripts',
    effect: 'wipe',
    tone: 'muted',
    categories: ['web', 'sistemas'],
    items: [...projectsData.web, ...projectsData.sistemas].map(mapProjectToShowcaseItem),
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Interfaces, Pixelart e Identidade visual',
    effect: 'wipe',
    tone: 'white',
    categories: ['design'],
    items: projectsData.design.map(mapProjectToShowcaseItem),
  },
  {
    id: 'oss',
    title: 'OSS',
    subtitle: 'Projetos de código aberto',
    effect: 'wipe',
    tone: 'muted',
    categories: ['oss'],
    items: projectsData.oss.map(mapProjectToShowcaseItem),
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

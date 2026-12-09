import type { ProjectCategory, ProjectJsonEntry, ProjectKind, ProjectsJson, ShowcaseItem, ShowcaseSectionConfig } from '../types'
import rawProjects from './projects.json'

const projectsData = rawProjects as ProjectsJson

export const PROJECT_KINDS: readonly ProjectKind[] = ['Trabalho', 'Desafio', 'Estudo']

const KIND_PRIORITY: Record<ProjectKind, number> = {
  Trabalho: 0,
  Desafio: 1,
  Estudo: 2,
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
  web: 'Projetos Web',
  design: 'Design',
  sistemas: 'Sistemas',
  oss: 'OSS',
  blog: 'Blog',
}

export const sectionBreadcrumbLabels: Record<ProjectCategory, string> = {
  web: 'Projetos Web',
  design: 'Projetos de Design',
  sistemas: 'Projetos de Sistemas',
  oss: 'Projetos OSS',
  blog: 'Blog',
}

export function getProjectById(id: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.id === id)
}

export function getProjectBySlugOrId(slugOrId: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.slug === slugOrId || project.id === slugOrId)
}

export function getSectionById(id: string): ShowcaseSectionConfig | undefined {
  return showcaseSections.find((section) => section.id === id)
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
  return {
    prev: index > 0 ? allProjects[index - 1] : null,
    next: index < allProjects.length - 1 ? allProjects[index + 1] : null,
  }
}

export const showcaseSections: ShowcaseSectionConfig[] = [
  {
    id: 'web',
    title: 'Projetos Web',
    subtitle: 'Produtos digitais, portais e landing pages',
    effect: 'wipe',
    tone: 'muted',
    items: projectsData.web.map(mapProjectToShowcaseItem),
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Design Systems, interfaces e jogos',
    effect: 'wipe',
    tone: 'white',
    items: projectsData.design.map(mapProjectToShowcaseItem),
  },
  {
    id: 'sistemas',
    title: 'Sistemas',
    subtitle: 'Linguagem C, Unix, CLI e engenharia de software',
    effect: 'wipe',
    tone: 'muted',
    items: projectsData.sistemas.map(mapProjectToShowcaseItem),
  },
  {
    id: 'oss',
    title: 'OSS',
    subtitle: 'Projetos de código aberto',
    effect: 'wipe',
    tone: 'white',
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

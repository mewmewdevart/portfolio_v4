import type { ProjectCategory, ProjectJsonEntry, ProjectsJson, ShowcaseItem, ShowcaseSectionConfig } from '../types'
import rawProjects from './projects.json'

const projectsData = rawProjects as ProjectsJson

const mapProjectToShowcaseItem = (entry: ProjectJsonEntry): ShowcaseItem => {
  const fallbackGallery = entry.banner ? [{ src: entry.banner, alt: entry.bannerAlt || entry.titulo }] : []
  const gallery = (entry.galeria && entry.galeria.length > 0 ? entry.galeria : fallbackGallery).slice(0, 6)

  return {
    id: entry.id,
    categoria: entry.categoria,
    title: entry.titulo,
    subtitle: entry.subtitulo,
    context: entry.contexto,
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

const allProjects: ShowcaseItem[] = (['web', 'design', 'oss' /* , 'blog' */] as const).flatMap((category) =>
  projectsData[category].map(mapProjectToShowcaseItem),
)

export const sectionLabels: Record<ProjectCategory, string> = {
  web: 'Web Site',
  design: 'Design',
  oss: 'OSS',
  blog: 'Blog',
}

export function getProjectById(id: string): ShowcaseItem | undefined {
  return allProjects.find((project) => project.id === id)
}

export function getRelatedProjects(project: ShowcaseItem, limit = 3): ShowcaseItem[] {
  return allProjects.filter((item) => item.categoria === project.categoria && item.id !== project.id).slice(0, limit)
}

export const showcaseSections: ShowcaseSectionConfig[] = [
  {
    id: 'web',
    title: 'Web Site',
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
    id: 'oss',
    title: 'OSS',
    subtitle: 'Projetos e código aberto no GitHub',
    effect: 'wipe',
    tone: 'muted',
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

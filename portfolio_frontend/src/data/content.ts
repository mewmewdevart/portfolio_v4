import type { Project, ProjectRole, ShowcaseItem, ShowcaseSectionConfig } from '../types'

/** Generates `count` items with sequential ids. Replace with real entries later. */
const createList = <T>(count: number, build: (index: number) => T): T[] => Array.from({ length: count }, (_, index) => build(index))

const projectRoles: ProjectRole[][] = [
  ['Design', 'Animação', 'Front-end'],
  ['Animação', 'Front-end'],
  ['Design', 'Front-end'],
  ['Front-end', 'Back-end'],
]

const formatRoles = (roles: ProjectRole[]) => `Atuação: ${roles.join('  ')}`

export const designWorks: ShowcaseItem[] = createList(14, (index) => ({
  id: `design-${index + 1}`,
  title: `Design Lorem ${index + 1}`,
  caption: formatRoles(projectRoles[index % projectRoles.length]),
  imageLabel: `Captura do projeto de design ${index + 1}`,
  url: 'https://www.exemplo.com.br',
}))

export const projects: Project[] = createList(15, (index) => {
  const roles = projectRoles[index % projectRoles.length]
  return {
    id: `project-${index + 1}`,
    title: `Projeto Lorem ${index + 1}`,
    caption: formatRoles(roles),
    imageLabel: `Captura de tela do Projeto Lorem ${index + 1}`,
    roles,
    url: 'https://www.exemplo.com.br',
  }
})

export const openSourceRepos: ShowcaseItem[] = [
  { id: 'repo-1', title: 'lorem-ipsum', caption: 'Lorem ipsum dolor sit amet, consectetur.', imageLabel: 'Capa do repositório lorem-ipsum', url: 'https://github.com/' },
  { id: 'repo-2', title: 'dolor-sit', caption: 'Sed do eiusmod tempor incididunt.', imageLabel: 'Capa do repositório dolor-sit', url: 'https://github.com/' },
  { id: 'repo-3', title: 'amet-elit', caption: 'Ut enim ad minim veniam.', imageLabel: 'Capa do repositório amet-elit', url: 'https://github.com/' },
]

export const articles: ShowcaseItem[] = [
  { id: 'article-1', title: 'Lorem ipsum dolor sit amet consectetur', caption: 'Medium', imageLabel: 'Capa do artigo Lorem ipsum dolor sit amet consectetur', url: 'https://medium.com/' },
  { id: 'article-2', title: 'Adipiscing elit sed do eiusmod tempor', caption: 'Dev.to', imageLabel: 'Capa do artigo Adipiscing elit sed do eiusmod tempor', url: 'https://dev.to/' },
  { id: 'article-3', title: 'Ut labore et dolore magna aliqua', caption: 'Blog pessoal', imageLabel: 'Capa do artigo Ut labore et dolore magna aliqua', url: 'https://www.exemplo.com.br' },
]

export const showcaseSections: ShowcaseSectionConfig[] = [
  { id: 'design', title: 'Design', subtitle: 'Design visual', effect: 'roll', tone: 'muted', items: designWorks },
  { id: 'web', title: 'Web Site', subtitle: 'Criação de sites', effect: 'wipe', tone: 'white', items: projects },
  { id: 'oss', title: 'OSS', subtitle: 'Código aberto', effect: 'drop', tone: 'muted', items: openSourceRepos },
  { id: 'blog', title: 'Blog', subtitle: 'Artigos', effect: 'drop', tone: 'white', items: articles },
]

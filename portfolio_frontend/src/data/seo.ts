import type { ShowcaseItem } from '../types'
import { allProjects, getProjectBySlugOrId, getSectionIdForCategory, showcaseSectionTitles } from './content'
import { SITE_URL, siteConfig, skillGroups, socialLinks } from './site'

export interface PageSeoMetadata {
  title: string
  description: string
  canonicalUrl: string
  robots: string
  ogType: 'website' | 'article'
  ogTitle: string
  ogDescription: string
  ogUrl: string
  ogImage: string
  ogImageAlt: string
  jsonLd: Record<string, unknown>[]
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalized}`
}

function buildProjectSchema(project: ShowcaseItem): Record<string, unknown> {
  const canonicalUrl = `${SITE_URL}/projetos/${encodeURIComponent(project.slug)}`
  const imagePath = project.image || project.tabletImage || siteConfig.defaultOgImage
  const ogImage = toAbsoluteUrl(imagePath)
  const sameAs = [project.linkProjeto, project.linkCodigo].filter((url): url is string => Boolean(url))

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': project.linkCodigo ? ['CreativeWork', 'SoftwareSourceCode'] : 'CreativeWork',
    name: project.title,
    headline: project.title,
    description: project.subtitle,
    url: canonicalUrl,
    image: ogImage,
    inLanguage: 'pt-BR',
    keywords: project.skills.join(', '),
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      url: `${SITE_URL}/`,
    },
  }

  if (project.linkCodigo) {
    schema.codeRepository = project.linkCodigo
    schema.programmingLanguage = project.skills
  }
  if (project.year) {
    schema.dateCreated = project.year
  }
  if (project.awardBadge) {
    schema.award = project.context ? `${project.awardBadge} — ${project.context}` : project.awardBadge
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs
  }

  return schema
}

export const HOME_SEO: PageSeoMetadata = {
  title: `${siteConfig.role} & Web Designer · ${siteConfig.name}`,
  description: `Portfólio de ${siteConfig.name} (${siteConfig.brandName}), ${siteConfig.role} e Web Designer. Aplicações web acessíveis (WCAG), escaláveis e de alta performance.`,
  canonicalUrl: `${SITE_URL}/`,
  robots: 'index, follow',
  ogType: 'website',
  ogTitle: `${siteConfig.role} & Web Designer · ${siteConfig.name}`,
  ogDescription:
    'Aplicações web acessíveis, escaláveis e de alta performance. React, Angular, TypeScript, Design Systems, WCAG e IA aplicada.',
  ogUrl: `${SITE_URL}/`,
  ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
  ogImageAlt: `Portfólio de ${siteConfig.name} (${siteConfig.brandName})`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      alternateName: siteConfig.brandName,
      jobTitle: siteConfig.role,
      description:
        'Frontend Software Developer na F1RST (Santander), especializada em React, Angular, TypeScript, Design Systems, acessibilidade digital (WCAG / ABNT NBR 17225), Core Web Vitals e SEO/AEO técnico.',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${siteConfig.defaultOgImage}`,
      email: `mailto:${siteConfig.email}`,
      worksFor: {
        '@type': 'Organization',
        name: 'F1RST (Santander)',
      },
      award: '1º Lugar — New Year, New You Portfolio Challenge (Google AI x DEV Community, 2026)',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São Paulo',
        addressCountry: 'BR',
      },
      knowsAbout: [
        ...skillGroups.flatMap((group) => group.items),
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS',
        'Web Design',
        'IA Aplicada à Engenharia',
        'Modernização de Sistemas Legados',
      ],
      sameAs: socialLinks.map((item) => item.url),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: siteConfig.brandName,
      url: `${SITE_URL}/`,
      inLanguage: 'pt-BR',
      description: `Portfólio oficial de ${siteConfig.name} (${siteConfig.brandName}).`,
      author: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Projetos de ${siteConfig.name}`,
      numberOfItems: allProjects.length,
      itemListElement: allProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: buildProjectSchema(project),
      })),
    },
  ],
}

export function getProjectSeo(project: ShowcaseItem): PageSeoMetadata {
  const canonicalUrl = `${SITE_URL}/projetos/${encodeURIComponent(project.slug)}`
  const sectionId = getSectionIdForCategory(project.categoria)
  const sectionUrl = `${SITE_URL}/#${encodeURIComponent(sectionId)}`
  const imagePath = project.image || project.tabletImage || siteConfig.defaultOgImage
  const ogImage = toAbsoluteUrl(imagePath)
  const ogImageAlt = project.imageLabel || project.tabletImageLabel || project.title

  return {
    title: `${project.title} · ${siteConfig.shortName}`,
    description: project.subtitle,
    canonicalUrl,
    robots: 'index, follow',
    ogType: 'article',
    ogTitle: `${project.title} · ${siteConfig.brandName}`,
    ogDescription: project.subtitle,
    ogUrl: canonicalUrl,
    ogImage,
    ogImageAlt,
    jsonLd: [
      buildProjectSchema(project),
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: showcaseSectionTitles[sectionId], item: sectionUrl },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
        ],
      },
    ],
  }
}

export function getNotFoundSeo(pathname: string): PageSeoMetadata {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const canonicalUrl = `${SITE_URL}${normalizedPath}`

  return {
    title: `Página não encontrada · ${siteConfig.shortName}`,
    description: `O conteúdo solicitado não foi encontrado no portfólio de ${siteConfig.name}.`,
    canonicalUrl,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogTitle: `Página não encontrada · ${siteConfig.brandName}`,
    ogDescription: `O conteúdo solicitado não foi encontrado no portfólio de ${siteConfig.name}.`,
    ogUrl: canonicalUrl,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: HOME_SEO.ogImageAlt,
    jsonLd: [],
  }
}

const LINKS_SEO: PageSeoMetadata = {
  title: `Links · ${siteConfig.brandName}`,
  description: `Portfólio, LinkedIn, GitHub, arte e contato de ${siteConfig.name} em um só lugar.`,
  canonicalUrl: `${SITE_URL}/links`,
  // A shortcut page for social bios: reachable, but kept out of search results.
  robots: 'noindex, follow',
  ogType: 'website',
  ogTitle: `Links · ${siteConfig.brandName}`,
  ogDescription: `Portfólio, LinkedIn, GitHub, arte e contato de ${siteConfig.name}.`,
  ogUrl: `${SITE_URL}/links`,
  ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
  ogImageAlt: HOME_SEO.ogImageAlt,
  jsonLd: [],
}

const PROJECTS_INDEX_SEO: PageSeoMetadata = {
  title: `Todos os Projetos · ${siteConfig.shortName}`,
  description: `Catálogo completo de projetos de desenvolvimento front-end, design systems, acessibilidade (WCAG), PWA e código aberto de ${siteConfig.name} (${siteConfig.brandName}).`,
  canonicalUrl: `${SITE_URL}/projetos`,
  robots: 'index, follow',
  ogType: 'website',
  ogTitle: `Todos os Projetos · ${siteConfig.brandName}`,
  ogDescription: `Todos os cases de desenvolvimento, design e open source de ${siteConfig.name}.`,
  ogUrl: `${SITE_URL}/projetos`,
  ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
  ogImageAlt: `Projetos de ${siteConfig.name} (${siteConfig.brandName})`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Todos os Projetos de ${siteConfig.name}`,
      url: `${SITE_URL}/projetos`,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      author: { '@id': `${SITE_URL}/#person` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: allProjects.length,
        itemListElement: allProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: buildProjectSchema(project),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projetos', item: `${SITE_URL}/projetos` },
      ],
    },
  ],
}

export function resolveSeoForRoute(
  route: { type: 'project'; id: string } | { type: 'projects' } | { type: 'links' } | null,
  pathname = '/',
): PageSeoMetadata {
  if (!route) return HOME_SEO
  if (route.type === 'links') return LINKS_SEO
  if (route.type === 'projects') return PROJECTS_INDEX_SEO
  const project = getProjectBySlugOrId(route.id)
  return project ? getProjectSeo(project) : getNotFoundSeo(pathname)
}

function setMetaContent(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/** Synchronizes document head metadata during client-side route transitions. */
export function applyDocumentSeo(seo: PageSeoMetadata) {
  document.title = seo.title
  setMetaContent('meta[name="description"]', 'name', 'description', seo.description)
  setMetaContent('meta[name="robots"]', 'name', 'robots', seo.robots)
  setMetaContent('meta[property="og:type"]', 'property', 'og:type', seo.ogType)
  setMetaContent('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle)
  setMetaContent('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription)
  setMetaContent('meta[property="og:url"]', 'property', 'og:url', seo.ogUrl)
  setMetaContent('meta[property="og:image"]', 'property', 'og:image', seo.ogImage)
  setMetaContent('meta[property="og:image:alt"]', 'property', 'og:image:alt', seo.ogImageAlt)

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonicalLink) {
    canonicalLink = document.createElement('link')
    canonicalLink.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalLink)
  }
  canonicalLink.setAttribute('href', seo.canonicalUrl)

  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((node) => node.remove())
  for (const schema of seo.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)
  }
}

import type { ShowcaseItem, ShowcaseSectionConfig } from '../types'
import { allProjects, getProjectBySlugOrId, getSectionById, getSectionIdForCategory, sectionBreadcrumbLabels } from './content'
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
  title: `${siteConfig.name} · ${siteConfig.role} & Web Designer`,
  description: `Portfólio de ${siteConfig.name} (${siteConfig.brandName}), ${siteConfig.role} e Web Designer. Aplicações web acessíveis (WCAG), escaláveis e de alta performance.`,
  canonicalUrl: `${SITE_URL}/`,
  robots: 'index, follow',
  ogType: 'website',
  ogTitle: `${siteConfig.name} · ${siteConfig.role}`,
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

export function getSectionSeo(section: ShowcaseSectionConfig): PageSeoMetadata {
  const canonicalUrl = `${SITE_URL}/secoes/${encodeURIComponent(section.id)}`
  const description = `${section.title}: ${section.subtitle}. Portfólio de ${siteConfig.name} (${siteConfig.brandName}).`

  return {
    title: `${section.title} · ${siteConfig.shortName}`,
    description,
    canonicalUrl,
    robots: 'index, follow',
    ogType: 'website',
    ogTitle: `${section.title} · ${siteConfig.brandName}`,
    ogDescription: `${section.subtitle} (${section.items.length} projetos)`,
    ogUrl: canonicalUrl,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: `${section.title} — Portfólio de ${siteConfig.name}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: section.title,
        description,
        url: canonicalUrl,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: section.items.length,
          itemListElement: section.items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            url: `${SITE_URL}/projetos/${encodeURIComponent(item.slug)}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: sectionBreadcrumbLabels[section.id], item: canonicalUrl },
        ],
      },
    ],
  }
}

export function getProjectSeo(project: ShowcaseItem): PageSeoMetadata {
  const canonicalUrl = `${SITE_URL}/projetos/${encodeURIComponent(project.slug)}`
  const sectionId = getSectionIdForCategory(project.categoria)
  const sectionUrl = `${SITE_URL}/secoes/${encodeURIComponent(sectionId)}`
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
          { '@type': 'ListItem', position: 2, name: sectionBreadcrumbLabels[sectionId], item: sectionUrl },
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

export function resolveSeoForRoute(route: { type: 'project'; id: string } | { type: 'section'; id: string } | null, pathname = '/'): PageSeoMetadata {
  if (!route) return HOME_SEO
  if (route.type === 'project') {
    const project = getProjectBySlugOrId(route.id)
    return project ? getProjectSeo(project) : getNotFoundSeo(pathname)
  }
  const section = getSectionById(route.id)
  return section ? getSectionSeo(section) : getNotFoundSeo(pathname)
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

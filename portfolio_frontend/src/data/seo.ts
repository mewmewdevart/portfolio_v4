import { DEFAULT_LOCALE, LOCALE_META, type Locale } from '../i18n/config'
import ptBRBundle from '../i18n/locales/pt-BR'
import type { LocaleBundle } from '../i18n/types'
import type { ShowcaseItem } from '../types'
import { allProjects as defaultAllProjects, getProjectBySlugOrId, getSectionIdForCategory } from './content'
import { SITE_URL, siteConfig, socialLinks } from './site'

export interface PageSeoMetadata {
  title: string
  description: string
  canonicalUrl: string
  robots: string
  ogType: 'website' | 'article'
  ogLocale: string
  ogTitle: string
  ogDescription: string
  ogUrl: string
  ogImage: string
  ogImageAlt: string
  jsonLd: Record<string, unknown>[]
}

export interface SeoResolutionContext {
  locale?: Locale
  bundle?: LocaleBundle
  projects?: ShowcaseItem[]
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE_URL}${normalized}`
}

function buildProjectSchema(project: ShowcaseItem, htmlLang: string): Record<string, unknown> {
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
    inLanguage: htmlLang,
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

export function getHomeSeo(ctx: SeoResolutionContext = {}): PageSeoMetadata {
  const locale = ctx.locale ?? DEFAULT_LOCALE
  const bundle = ctx.bundle ?? ptBRBundle
  const projects = ctx.projects ?? defaultAllProjects
  const meta = LOCALE_META[locale]

  return {
    title: bundle.seo.homeTitle,
    description: bundle.seo.homeDescription,
    canonicalUrl: `${SITE_URL}/`,
    robots: 'index, follow',
    ogType: 'website',
    ogLocale: meta.ogLocale,
    ogTitle: bundle.seo.homeTitle,
    ogDescription: bundle.seo.homeOgDescription,
    ogUrl: `${SITE_URL}/`,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: bundle.seo.homeOgImageAlt,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: siteConfig.name,
        alternateName: siteConfig.brandName,
        jobTitle: bundle.data.siteMeta.role,
        description: bundle.seo.personDescription,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${siteConfig.defaultOgImage}`,
        email: `mailto:${siteConfig.email}`,
        worksFor: {
          '@type': 'Organization',
          name: 'F1RST (Santander)',
        },
        award: bundle.seo.personAward,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'São Paulo',
          addressCountry: 'BR',
        },
        knowsAbout: [
          ...bundle.data.skillGroups.flatMap((group) => group.items),
          'JavaScript',
          'HTML5',
          'CSS3',
          'SCSS',
          'Web Design',
        ],
        sameAs: socialLinks.map((item) => item.url),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: siteConfig.brandName,
        url: `${SITE_URL}/`,
        inLanguage: meta.htmlLang,
        description: bundle.seo.websiteDescription,
        author: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: bundle.seo.projectsListName,
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: buildProjectSchema(project, meta.htmlLang),
        })),
      },
    ],
  }
}

export const HOME_SEO: PageSeoMetadata = getHomeSeo()

export function getProjectSeo(project: ShowcaseItem, ctx: SeoResolutionContext = {}): PageSeoMetadata {
  const locale = ctx.locale ?? DEFAULT_LOCALE
  const bundle = ctx.bundle ?? ptBRBundle
  const meta = LOCALE_META[locale]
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
    ogLocale: meta.ogLocale,
    ogTitle: `${project.title} · ${siteConfig.brandName}`,
    ogDescription: project.subtitle,
    ogUrl: canonicalUrl,
    ogImage,
    ogImageAlt,
    jsonLd: [
      buildProjectSchema(project, meta.htmlLang),
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: bundle.seo.breadcrumbHome, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: bundle.ui.showcase.sectionMeta[sectionId].title, item: sectionUrl },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
        ],
      },
    ],
  }
}

export function getNotFoundSeo(pathname: string, ctx: SeoResolutionContext = {}): PageSeoMetadata {
  const locale = ctx.locale ?? DEFAULT_LOCALE
  const bundle = ctx.bundle ?? ptBRBundle
  const meta = LOCALE_META[locale]
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const canonicalUrl = `${SITE_URL}${normalizedPath}`

  return {
    title: bundle.seo.notFoundTitle,
    description: bundle.seo.notFoundDescription,
    canonicalUrl,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogLocale: meta.ogLocale,
    ogTitle: bundle.seo.notFoundTitle,
    ogDescription: bundle.seo.notFoundDescription,
    ogUrl: canonicalUrl,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: bundle.seo.homeOgImageAlt,
    jsonLd: [],
  }
}

function getLinksSeo(ctx: SeoResolutionContext = {}): PageSeoMetadata {
  const locale = ctx.locale ?? DEFAULT_LOCALE
  const bundle = ctx.bundle ?? ptBRBundle
  const meta = LOCALE_META[locale]

  return {
    title: bundle.seo.linksTitle,
    description: bundle.seo.linksDescription,
    canonicalUrl: `${SITE_URL}/links`,
    // A shortcut page for social bios: reachable, but kept out of search results.
    robots: 'noindex, follow',
    ogType: 'website',
    ogLocale: meta.ogLocale,
    ogTitle: bundle.seo.linksTitle,
    ogDescription: bundle.seo.linksDescription,
    ogUrl: `${SITE_URL}/links`,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: bundle.seo.homeOgImageAlt,
    jsonLd: [],
  }
}

function getProjectsIndexSeo(ctx: SeoResolutionContext = {}): PageSeoMetadata {
  const locale = ctx.locale ?? DEFAULT_LOCALE
  const bundle = ctx.bundle ?? ptBRBundle
  const projects = ctx.projects ?? defaultAllProjects
  const meta = LOCALE_META[locale]

  return {
    title: bundle.seo.projectsIndexTitle,
    description: bundle.seo.projectsIndexDescription,
    canonicalUrl: `${SITE_URL}/projetos`,
    robots: 'index, follow',
    ogType: 'website',
    ogLocale: meta.ogLocale,
    ogTitle: bundle.seo.projectsIndexTitle,
    ogDescription: bundle.seo.projectsIndexOgDescription,
    ogUrl: `${SITE_URL}/projetos`,
    ogImage: `${SITE_URL}${siteConfig.defaultOgImage}`,
    ogImageAlt: bundle.seo.projectsIndexOgImageAlt,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: bundle.seo.projectsCollectionName,
        url: `${SITE_URL}/projetos`,
        inLanguage: meta.htmlLang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: buildProjectSchema(project, meta.htmlLang),
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: bundle.seo.breadcrumbHome, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: bundle.seo.breadcrumbProjects, item: `${SITE_URL}/projetos` },
        ],
      },
    ],
  }
}

export function resolveSeoForRoute(
  route: { type: 'project'; id: string } | { type: 'projects' } | { type: 'links' } | null,
  pathname = '/',
  ctx: SeoResolutionContext = {},
): PageSeoMetadata {
  if (!route) return getHomeSeo(ctx)
  if (route.type === 'links') return getLinksSeo(ctx)
  if (route.type === 'projects') return getProjectsIndexSeo(ctx)
  const projects = ctx.projects ?? defaultAllProjects
  const project = projects.find((item) => item.id === route.id || item.slug === route.id) ?? getProjectBySlugOrId(route.id)
  return project ? getProjectSeo(project, ctx) : getNotFoundSeo(pathname, ctx)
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

/** Synchronizes document head metadata during client-side route or locale transitions. */
export function applyDocumentSeo(seo: PageSeoMetadata) {
  document.title = seo.title
  setMetaContent('meta[name="description"]', 'name', 'description', seo.description)
  setMetaContent('meta[name="robots"]', 'name', 'robots', seo.robots)
  setMetaContent('meta[property="og:type"]', 'property', 'og:type', seo.ogType)
  setMetaContent('meta[property="og:locale"]', 'property', 'og:locale', seo.ogLocale)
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

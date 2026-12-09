/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { allProjects, prioritizeShowcaseItems, showcaseSections } from './data/content'
import { resolveSeoForRoute, type PageSeoMetadata } from './data/seo'
import { profile, SITE_URL, siteConfig, socialLinks } from './data/site'
import { parseAppRoute } from './hooks/useProjectRoute'

export interface PrerenderRouteSpec {
  path: string
  priority: string
  changefreq: string
}

export function getPrerenderRoutes(): PrerenderRouteSpec[] {
  return [
    { path: '/', priority: '1.0', changefreq: 'monthly' },
    ...showcaseSections.map((section) => ({
      path: `/secoes/${encodeURIComponent(section.id)}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...allProjects.map((project) => ({
      path: `/projetos/${encodeURIComponent(project.slug)}`,
      priority: '0.9',
      changefreq: 'monthly',
    })),
  ]
}

export function renderRoute(pathname: string): { appHtml: string; seo: PageSeoMetadata } {
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  )
  const route = parseAppRoute(pathname, '')
  const seo = resolveSeoForRoute(route, pathname)
  return { appHtml, seo }
}

export { allProjects, prioritizeShowcaseItems, profile, showcaseSections, SITE_URL, siteConfig, socialLinks }

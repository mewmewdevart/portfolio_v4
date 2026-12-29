import { useEffect, useSyncExternalStore, type MouseEvent } from 'react'
import { getProjectBySlugOrId } from '../data/content'
import { applyDocumentSeo, resolveSeoForRoute, type SeoResolutionContext } from '../data/seo'
import type { ShowcaseSectionId } from '../types'

const CANONICAL_PROJECT_PREFIX = '/projetos/'
const LEGACY_HASH_PROJECT_PREFIX = '#/projeto/'
const LEGACY_PATH_PROJECT_PREFIX = '/projeto/'

const NAVIGATE_EVENT = 'app:navigate'

/** Link-in-bio page, rendered without the site header and footer. */
export const LINKS_PATH = '/links'

/** Full projects catalog page (all sections, with optional `?secao=` filter). */
export const PROJECTS_PATH = '/projetos'

const VALID_SECTIONS = new Set<ShowcaseSectionId>(['desenvolvimento', 'design', 'oss'])

export type AppRoute =
  | { type: 'project'; id: string; slug: string; canonicalPath: string }
  | { type: 'projects'; section?: ShowcaseSectionId; canonicalPath: string }
  | { type: 'links'; canonicalPath: string }
  | null

/** Returns the pathname used to open the full projects catalog, optionally pre-filtered by section. */
export function getProjectsHref(section?: ShowcaseSectionId): string {
  return section ? `${PROJECTS_PATH}?secao=${encodeURIComponent(section)}` : PROJECTS_PATH
}

/** Returns the canonical pathname used to open a project detail page. */
export function getProjectHref(slugOrId: string): string {
  const project = getProjectBySlugOrId(slugOrId)
  const slug = project?.slug ?? slugOrId
  return `${CANONICAL_PROJECT_PREFIX}${encodeURIComponent(slug)}`
}

function extractSegment(value: string, prefix: string): string | null {
  if (!value.startsWith(prefix)) return null
  const raw = decodeURIComponent(value.slice(prefix.length)).replace(/\/+$/, '')
  return raw || null
}

function resolveProjectRoute(slugOrId: string): AppRoute {
  const project = getProjectBySlugOrId(slugOrId)
  const id = project?.id ?? slugOrId
  const slug = project?.slug ?? slugOrId
  return {
    type: 'project',
    id,
    slug,
    canonicalPath: `${CANONICAL_PROJECT_PREFIX}${encodeURIComponent(slug)}`,
  }
}

export function parseAppRoute(pathname?: string, hash?: string, search?: string): AppRoute {
  const currentPath = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  const currentHash = hash ?? (typeof window !== 'undefined' ? window.location.hash : '')
  const currentSearch = search ?? (typeof window !== 'undefined' ? window.location.search : '')
  const normalizedPath = currentPath.replace(/\/+$/, '')

  if (normalizedPath === LINKS_PATH) {
    return { type: 'links', canonicalPath: LINKS_PATH }
  }

  if (normalizedPath === PROJECTS_PATH) {
    const rawSection = new URLSearchParams(currentSearch).get('secao') as ShowcaseSectionId | null
    const section = rawSection && VALID_SECTIONS.has(rawSection) ? rawSection : undefined
    return { type: 'projects', section, canonicalPath: PROJECTS_PATH }
  }

  const projectSlugOrId =
    extractSegment(currentPath, CANONICAL_PROJECT_PREFIX) ??
    extractSegment(currentPath, LEGACY_PATH_PROJECT_PREFIX) ??
    extractSegment(currentHash, LEGACY_HASH_PROJECT_PREFIX)

  if (projectSlugOrId) {
    return resolveProjectRoute(projectSlugOrId)
  }

  return null
}

function getRouteSnapshotKey(pathname?: string, hash?: string, search?: string): string {
  const route = parseAppRoute(pathname, hash, search)
  if (!route) return ''
  if (route.type === 'links') return 'links'
  if (route.type === 'projects') return `projects|${route.section ?? ''}`
  return `project|${route.id}|${route.slug}`
}

function parseSnapshotKey(key: string): AppRoute {
  if (key === 'links') return { type: 'links', canonicalPath: LINKS_PATH }
  if (key.startsWith('projects|')) {
    const rawSection = key.slice('projects|'.length) as ShowcaseSectionId
    const section = rawSection && VALID_SECTIONS.has(rawSection) ? rawSection : undefined
    return { type: 'projects', section, canonicalPath: PROJECTS_PATH }
  }
  if (!key || !key.startsWith('project|')) return null
  const [, id, slug] = key.split('|')
  return {
    type: 'project',
    id,
    slug,
    canonicalPath: `${CANONICAL_PROJECT_PREFIX}${encodeURIComponent(slug)}`,
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener('hashchange', onStoreChange)
  window.addEventListener('popstate', onStoreChange)
  window.addEventListener(NAVIGATE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener('hashchange', onStoreChange)
    window.removeEventListener('popstate', onStoreChange)
    window.removeEventListener(NAVIGATE_EVENT, onStoreChange)
  }
}

function scrollToAnchor(anchorId: string) {
  if (anchorId === 'inicio') {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    return window.requestAnimationFrame(() => {})
  }

  let attempts = 0
  const tryScroll = () => {
    const target = document.getElementById(anchorId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (attempts < 12) {
      attempts += 1
      window.setTimeout(tryScroll, 60)
    }
  }
  return window.requestAnimationFrame(tryScroll)
}

/** Navigates within the SPA using the History API while keeping real pathnames. */
export function navigate(href: string) {
  if (typeof window === 'undefined') return

  if (href.startsWith('#')) {
    const anchorId = href.slice(1)
    if (anchorId) scrollToAnchor(anchorId)
    return
  }

  const targetUrl = new URL(href, window.location.origin)
  const isSamePath = targetUrl.pathname === window.location.pathname

  if (isSamePath && !targetUrl.hash && targetUrl.pathname === '/') {
    if (window.location.hash) {
      window.history.replaceState(null, '', '/')
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    return
  }

  if (isSamePath && targetUrl.hash) {
    const anchorId = targetUrl.hash.slice(1)
    if (window.location.hash !== targetUrl.hash) {
      window.history.pushState(null, '', `${targetUrl.pathname}${targetUrl.hash}`)
    }
    if (anchorId) scrollToAnchor(anchorId)
    return
  }

  window.history.pushState(null, '', `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`)
  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}

/** Intercepts plain left-clicks on internal links for SPA navigation while preserving middle/meta clicks. */
export function handleSpaLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  const href = event.currentTarget.getAttribute('href')
  if (!href || (!href.startsWith('/') && !href.startsWith('#'))) return

  event.preventDefault()
  navigate(href)
}

/**
 * Client-side route state backed by real URLs (`/projetos/<slug>`),
 * with legacy `/projeto/<id>` and `#/projeto/<id>` support.
 */
export function useAppRoute(initialPath?: string, seoContext?: SeoResolutionContext): AppRoute {
  const routeKey = useSyncExternalStore(
    subscribe,
    () => getRouteSnapshotKey(),
    // On the client, hydrate with the real URL so prerendered routes (/links, /projetos, /projetos/...) match the server HTML.
    () => (initialPath !== undefined ? getRouteSnapshotKey(initialPath, '', '') : getRouteSnapshotKey()),
  )
  const activeRoute = parseSnapshotKey(routeKey)
  const locale = seoContext?.locale
  const bundle = seoContext?.bundle
  const projects = seoContext?.projects

  useEffect(() => {
    const currentRoute = parseAppRoute()
    if (currentRoute && (window.location.pathname !== currentRoute.canonicalPath || window.location.hash.startsWith('#/'))) {
      window.history.replaceState(null, '', currentRoute.canonicalPath)
    }

    applyDocumentSeo(resolveSeoForRoute(currentRoute, window.location.pathname, { locale, bundle, projects }))
  }, [routeKey, locale, bundle, projects])

  useEffect(() => {
    const currentRoute = parseAppRoute()

    if (currentRoute) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    const anchorId = window.location.hash.replace(/^#/, '')
    if (!anchorId || anchorId.startsWith('/')) return

    const frame = scrollToAnchor(anchorId)
    return () => window.cancelAnimationFrame(frame)
  }, [routeKey])

  return activeRoute
}

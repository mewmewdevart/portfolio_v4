import { useEffect, useSyncExternalStore, type MouseEvent } from 'react'
import { getProjectBySlugOrId, resolveSectionTarget } from '../data/content'
import { applyDocumentSeo, resolveSeoForRoute } from '../data/seo'
import type { ProjectCategory } from '../types'

const CANONICAL_PROJECT_PREFIX = '/projetos/'
const CANONICAL_SECTION_PREFIX = '/secoes/'
const LEGACY_HASH_PROJECT_PREFIX = '#/projeto/'
const LEGACY_PATH_PROJECT_PREFIX = '/projeto/'
const LEGACY_HASH_SECTION_PREFIX = '#/secao/'
const LEGACY_PATH_SECTION_PREFIX = '/secao/'

const NAVIGATE_EVENT = 'app:navigate'

export type AppRoute =
  | { type: 'project'; id: string; slug: string; canonicalPath: string }
  | { type: 'section'; id: string; defaultCategory?: ProjectCategory; canonicalPath: string }
  | null

/** Returns the canonical pathname used to open a project detail page. */
export function getProjectHref(slugOrId: string): string {
  const project = getProjectBySlugOrId(slugOrId)
  const slug = project?.slug ?? slugOrId
  return `${CANONICAL_PROJECT_PREFIX}${encodeURIComponent(slug)}`
}

/** Returns the canonical pathname used to open a section's full listing page. */
export function getSectionHref(id: string): string {
  return `${CANONICAL_SECTION_PREFIX}${encodeURIComponent(id)}`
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

function resolveSectionRoute(id: string): AppRoute {
  const target = resolveSectionTarget(id)
  const sectionId = target?.sectionId ?? id
  return {
    type: 'section',
    id: sectionId,
    defaultCategory: target?.defaultCategory,
    canonicalPath: `${CANONICAL_SECTION_PREFIX}${encodeURIComponent(sectionId)}`,
  }
}

export function parseAppRoute(pathname?: string, hash?: string): AppRoute {
  const currentPath = pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  const currentHash = hash ?? (typeof window !== 'undefined' ? window.location.hash : '')

  const projectSlugOrId =
    extractSegment(currentPath, CANONICAL_PROJECT_PREFIX) ??
    extractSegment(currentPath, LEGACY_PATH_PROJECT_PREFIX) ??
    extractSegment(currentHash, LEGACY_HASH_PROJECT_PREFIX)

  if (projectSlugOrId) {
    return resolveProjectRoute(projectSlugOrId)
  }

  const sectionId =
    extractSegment(currentPath, CANONICAL_SECTION_PREFIX) ??
    extractSegment(currentPath, LEGACY_PATH_SECTION_PREFIX) ??
    extractSegment(currentHash, LEGACY_HASH_SECTION_PREFIX)

  if (sectionId) {
    return resolveSectionRoute(sectionId)
  }

  return null
}

function getRouteSnapshotKey(pathname?: string, hash?: string): string {
  const route = parseAppRoute(pathname, hash)
  if (!route) return ''
  return route.type === 'project'
    ? `project|${route.id}|${route.slug}`
    : `section|${route.id}|${route.defaultCategory ?? ''}`
}

function parseSnapshotKey(key: string): AppRoute {
  if (!key) return null
  if (key.startsWith('project|')) {
    const [, id, slug] = key.split('|')
    return {
      type: 'project',
      id,
      slug,
      canonicalPath: `${CANONICAL_PROJECT_PREFIX}${encodeURIComponent(slug)}`,
    }
  }
  if (key.startsWith('section|')) {
    const [, id, defaultCategory] = key.split('|')
    return {
      type: 'section',
      id,
      defaultCategory: (defaultCategory || undefined) as ProjectCategory | undefined,
      canonicalPath: `${CANONICAL_SECTION_PREFIX}${encodeURIComponent(id)}`,
    }
  }
  return null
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
 * Client-side route state backed by real URLs (`/projetos/<slug>` and `/secoes/<id>`),
 * with legacy `/projeto/<id>`, `#/projeto/<id>`, `/secao/<id>`, and `#/secao/<id>` support.
 */
export function useAppRoute(initialPath?: string): AppRoute {
  const routeKey = useSyncExternalStore(
    subscribe,
    () => getRouteSnapshotKey(),
    () => getRouteSnapshotKey(initialPath ?? '/', ''),
  )
  const activeRoute = parseSnapshotKey(routeKey)

  useEffect(() => {
    const currentRoute = parseAppRoute()
    if (currentRoute && (window.location.pathname !== currentRoute.canonicalPath || window.location.hash.startsWith('#/'))) {
      const search =
        currentRoute.type === 'section' && currentRoute.defaultCategory && !window.location.search
          ? `?area=${encodeURIComponent(currentRoute.defaultCategory)}`
          : window.location.search
      window.history.replaceState(null, '', `${currentRoute.canonicalPath}${search}`)
    }

    applyDocumentSeo(resolveSeoForRoute(currentRoute, window.location.pathname))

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

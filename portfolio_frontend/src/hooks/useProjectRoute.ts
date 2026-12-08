import { useEffect, useSyncExternalStore } from 'react'

const HASH_PREFIX = '#/projeto/'
const PATH_PREFIX = '/projeto/'
const SECTION_HASH_PREFIX = '#/secao/'
const SECTION_PATH_PREFIX = '/secao/'

export type AppRoute =
  | { type: 'project'; id: string }
  | { type: 'section'; id: string }
  | null

/** Returns the canonical URL hash used to open a project detail page. */
export function getProjectHref(id: string): string {
  return `${HASH_PREFIX}${encodeURIComponent(id)}`
}

/** Returns the canonical URL hash used to open a section's full listing page. */
export function getSectionHref(id: string): string {
  return `${SECTION_HASH_PREFIX}${encodeURIComponent(id)}`
}

function extractId(value: string, prefix: string): string | null {
  if (!value.startsWith(prefix)) return null
  const id = decodeURIComponent(value.slice(prefix.length)).replace(/\/+$/, '')
  return id || null
}

export function parseProjectId(): string | null {
  const { hash, pathname } = window.location
  return extractId(hash, HASH_PREFIX) ?? extractId(pathname, PATH_PREFIX)
}

export function parseSectionId(): string | null {
  const { hash, pathname } = window.location
  return extractId(hash, SECTION_HASH_PREFIX) ?? extractId(pathname, SECTION_PATH_PREFIX)
}

function getRouteSnapshotKey(): string {
  const projectId = parseProjectId()
  if (projectId) return `project:${projectId}`
  const sectionId = parseSectionId()
  if (sectionId) return `section:${sectionId}`
  return ''
}

export function parseAppRoute(): AppRoute {
  const projectId = parseProjectId()
  if (projectId) return { type: 'project', id: projectId }
  const sectionId = parseSectionId()
  if (sectionId) return { type: 'section', id: sectionId }
  return null
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener('hashchange', onStoreChange)
  window.addEventListener('popstate', onStoreChange)
  return () => {
    window.removeEventListener('hashchange', onStoreChange)
    window.removeEventListener('popstate', onStoreChange)
  }
}

/**
 * Lightweight client-side route state backed by `#/projeto/<id>` and `#/secao/<id>`
 * (with `/projeto/<id>` and `/secao/<id>` fallbacks).
 * Works across static hosts without server rewrite rules and preserves native browser history.
 */
export function useAppRoute(): AppRoute {
  const routeKey = useSyncExternalStore(subscribe, getRouteSnapshotKey, () => '')

  useEffect(() => {
    if (routeKey) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    const anchorId = window.location.hash.replace(/^#/, '')
    if (!anchorId || anchorId.startsWith('/')) return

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

    const frame = window.requestAnimationFrame(tryScroll)
    return () => window.cancelAnimationFrame(frame)
  }, [routeKey])

  if (routeKey.startsWith('project:')) return { type: 'project', id: routeKey.slice('project:'.length) }
  if (routeKey.startsWith('section:')) return { type: 'section', id: routeKey.slice('section:'.length) }
  return null
}

export function useProjectRoute() {
  const route = useAppRoute()
  return route?.type === 'project' ? route.id : null
}

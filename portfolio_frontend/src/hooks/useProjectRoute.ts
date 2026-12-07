import { useEffect, useSyncExternalStore } from 'react'

const HASH_PREFIX = '#/projeto/'
const PATH_PREFIX = '/projeto/'

/** Returns the canonical URL hash used to open a project detail page. */
export function getProjectHref(id: string): string {
  return `${HASH_PREFIX}${encodeURIComponent(id)}`
}

export function parseProjectId(): string | null {
  const { hash, pathname } = window.location

  if (hash.startsWith(HASH_PREFIX)) {
    const id = decodeURIComponent(hash.slice(HASH_PREFIX.length)).replace(/\/+$/, '')
    return id || null
  }

  if (pathname.startsWith(PATH_PREFIX)) {
    const id = decodeURIComponent(pathname.slice(PATH_PREFIX.length)).replace(/\/+$/, '')
    return id || null
  }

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
 * Lightweight client-side route state backed by `#/projeto/<id>` (with `/projeto/<id>` fallback).
 * Works across static hosts without server rewrite rules and preserves native browser history.
 */
export function useProjectRoute() {
  const projectId = useSyncExternalStore(subscribe, parseProjectId, () => null)

  useEffect(() => {
    if (projectId) {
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
  }, [projectId])

  return projectId
}

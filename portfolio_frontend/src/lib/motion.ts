import { useEffect, useLayoutEffect } from 'react'

/** Media queries shared by animated components. */
export const motionQueries = {
  allowMotion: '(prefers-reduced-motion: no-preference)',
  reduceMotion: '(prefers-reduced-motion: reduce)',
} as const

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true
  return window.matchMedia(motionQueries.reduceMotion).matches
}

/** Runs synchronously before paint on the client while staying SSR-safe on the server. */
export const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

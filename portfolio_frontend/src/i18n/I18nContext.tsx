/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  allProjects as defaultAllProjects,
  allShowcaseSections as defaultAllShowcaseSections,
  buildAllShowcaseSections,
  buildHomeShowcaseSections,
  getAdjacentProjects as getAdjacentFromList,
  getProjectById as getProjectFromList,
  showcaseSections as defaultShowcaseSections,
} from '../data/content'
import type { ProjectsBySection, ShowcaseItem, ShowcaseSectionConfig } from '../types'
import { DEFAULT_LOCALE, LOCALE_META, persistLocale, resolveClientLocale, type Locale } from './config'
import ptBRBundle from './locales/pt-BR'
import type { LocaleBundle, LocaleSeoMessages, LocaleSiteData, LocaleUiMessages } from './types'

interface LoadedLocaleState {
  locale: Locale
  bundle: LocaleBundle
  allShowcaseSections: ShowcaseSectionConfig[]
  showcaseSections: ShowcaseSectionConfig[]
  allProjects: ShowcaseItem[]
}

const DEFAULT_STATE: LoadedLocaleState = {
  locale: DEFAULT_LOCALE,
  bundle: ptBRBundle,
  allShowcaseSections: defaultAllShowcaseSections,
  showcaseSections: defaultShowcaseSections,
  allProjects: defaultAllProjects,
}

const localeCache = new Map<Locale, LoadedLocaleState>([[DEFAULT_LOCALE, DEFAULT_STATE]])

async function loadLocaleState(locale: Locale): Promise<LoadedLocaleState> {
  const cached = localeCache.get(locale)
  if (cached) return cached

  let bundle: LocaleBundle
  let rawProjects: ProjectsBySection

  if (locale === 'en') {
    const [bundleMod, projectsMod] = await Promise.all([
      import('./locales/en.ts'),
      import('virtual:projects/en'),
    ])
    bundle = bundleMod.default
    rawProjects = projectsMod.default
  } else {
    return DEFAULT_STATE
  }

  const allSections = buildAllShowcaseSections(rawProjects, bundle.ui.showcase.sectionMeta)
  const homeSections = buildHomeShowcaseSections(allSections)
  const projects = allSections.flatMap((section) => section.items)

  const state: LoadedLocaleState = {
    locale,
    bundle,
    allShowcaseSections: allSections,
    showcaseSections: homeSections,
    allProjects: projects,
  }
  localeCache.set(locale, state)
  return state
}

export interface I18nContextValue {
  locale: Locale
  setLocale: (nextLocale: Locale) => Promise<void>
  isLoading: boolean
  t: LocaleUiMessages
  data: LocaleSiteData
  seo: LocaleSeoMessages
  bundle: LocaleBundle
  allShowcaseSections: ShowcaseSectionConfig[]
  showcaseSections: ShowcaseSectionConfig[]
  allProjects: ShowcaseItem[]
  getProjectById: (id: string) => ShowcaseItem | undefined
  getAdjacentProjects: (id: string) => { prev: ShowcaseItem | null; next: ShowcaseItem | null }
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  // Always starts on DEFAULT_LOCALE so client hydration matches prerendered HTML without mismatches.
  const [state, setState] = useState<LoadedLocaleState>(DEFAULT_STATE)
  const [isLoading, setIsLoading] = useState(false)
  const requestIdRef = useRef(0)

  const applyLocale = useCallback(async (nextLocale: Locale, persist: boolean) => {
    if (persist) persistLocale(nextLocale)

    const cached = localeCache.get(nextLocale)
    if (cached) {
      requestIdRef.current += 1
      setState(cached)
      setIsLoading(false)
      return
    }

    const requestId = ++requestIdRef.current
    setIsLoading(true)
    try {
      const loaded = await loadLocaleState(nextLocale)
      if (requestIdRef.current === requestId) {
        setState(loaded)
      }
    } finally {
      if (requestIdRef.current === requestId) {
        setIsLoading(false)
      }
    }
  }, [])

  // On client mount, switch dynamically if the user has a saved or browser preference.
  useEffect(() => {
    const preferred = resolveClientLocale()
    if (preferred === DEFAULT_LOCALE) return

    let cancelled = false
    const requestId = ++requestIdRef.current
    void loadLocaleState(preferred).then((loaded) => {
      if (!cancelled && requestIdRef.current === requestId) {
        setState(loaded)
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Keep <html lang="..."> synchronized with the active language.
  useEffect(() => {
    document.documentElement.lang = LOCALE_META[state.locale].htmlLang
  }, [state.locale])

  const setLocale = useCallback(
    (nextLocale: Locale) => applyLocale(nextLocale, true),
    [applyLocale],
  )

  const value = useMemo<I18nContextValue>(() => {
    return {
      locale: state.locale,
      setLocale,
      isLoading,
      t: state.bundle.ui,
      data: state.bundle.data,
      seo: state.bundle.seo,
      bundle: state.bundle,
      allShowcaseSections: state.allShowcaseSections,
      showcaseSections: state.showcaseSections,
      allProjects: state.allProjects,
      getProjectById: (id: string) => getProjectFromList(id, state.allProjects),
      getAdjacentProjects: (id: string) => getAdjacentFromList(id, state.allProjects),
    }
  }, [state, setLocale, isLoading])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export const SUPPORTED_LOCALES = ['pt-BR', 'en'] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'pt-BR'

export const LOCALE_STORAGE_KEY = 'portfolio:locale'

export interface LocaleMeta {
  code: Locale
  label: string
  shortLabel: string
  htmlLang: string
  ogLocale: string
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  'pt-BR': {
    code: 'pt-BR',
    label: 'Português (Brasil)',
    shortLabel: 'PT',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
  },
  en: {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
}

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && (SUPPORTED_LOCALES as readonly string[]).includes(value))
}

/**
 * Resolves the visitor's preferred locale on the client:
 * 1. Explicit choice saved in localStorage
 * 2. Browser language (`navigator.language`)
 * 3. Default locale (`pt-BR`)
 */
export function resolveClientLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (isSupportedLocale(stored)) return stored
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions).
  }

  const browserLang = window.navigator.language?.toLowerCase() ?? ''
  if (browserLang.startsWith('en')) return 'en'

  return DEFAULT_LOCALE
}

export function persistLocale(locale: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Ignore storage access errors.
  }
}

import { LOCALE_META, SUPPORTED_LOCALES, useI18n } from '../../i18n'

interface LanguageSwitcherProps {
  className?: string
}

/**
 * Compact, accessible segmented pill to toggle the active language dynamically
 * without reloading the page.
 */
export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { locale, setLocale, isLoading, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.groupLabel}
      aria-busy={isLoading || undefined}
      className={`inline-flex items-center rounded-full border border-line bg-page p-0.5 shadow-xs ${className}`}
    >
      {SUPPORTED_LOCALES.map((code) => {
        const meta = LOCALE_META[code]
        const isActive = locale === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => void setLocale(code)}
            aria-pressed={isActive}
            aria-label={t.languageSwitcher.switchTo(meta.label)}
            className={`min-h-8 min-w-9 cursor-pointer rounded-full px-2.5 text-[11px] font-bold tracking-[0.08em] uppercase transition-colors duration-200 ${
              isActive
                ? 'bg-ink text-white shadow-xs'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            {meta.shortLabel}
          </button>
        )
      })}
    </div>
  )
}

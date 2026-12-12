import { useSyncExternalStore } from 'react'
import { siteConfig } from '../../data/site'

const noopSubscribe = () => () => {}
const getCurrentYear = () => new Date().getFullYear()
// Year when the prerendered HTML was generated (build time).
const BUILD_YEAR = new Date().getFullYear()

/**
 * Always shows the visitor's current year, even if the site was built in an earlier year:
 * hydration uses the build-time year (matching the prerendered HTML, so no mismatch),
 * then React re-renders with the year from the visitor's clock.
 */
function useCurrentYear() {
  return useSyncExternalStore(noopSubscribe, getCurrentYear, () => BUILD_YEAR)
}

/** "© <year> MewMewDevArt. Todos os direitos reservados." with the brand in the script wordmark style. */
export function Copyright({ className = '' }: { className?: string }) {
  const year = useCurrentYear()
  return (
    <p className={`text-xs text-ink-muted ${className}`}>
      © {year}{' '}
      <span className="font-script text-base font-semibold text-ink">
        {siteConfig.shortName}
        <span className="text-primary">.</span>
      </span>{' '}
      Todos os direitos reservados.
    </p>
  )
}

import { siteConfig } from '../../data/site'
import { LogoMark } from './LogoMark'

/** Header brand mark combining logo icon and handwriting wordmark. */
export function Logo({ className = 'text-3xl' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 font-script leading-none font-semibold text-ink ${className}`}>
      <LogoMark className="w-15 shrink-0 overflow-visible" />
      <span>
        {siteConfig.shortName}
        <span className="text-primary">.</span>
      </span>
    </span>
  )
}

import { siteConfig } from '../../data/site'

/** Header brand mark combining logo icon and handwriting wordmark. */
export function Logo({ className = 'text-3xl' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 font-script leading-none font-semibold text-ink ${className}`}>
      <img src="/logo.svg" alt="" className="w-15" />
      <span>
        {siteConfig.shortName}
        <span className="text-accent">.</span>
      </span>
    </span>
  )
}

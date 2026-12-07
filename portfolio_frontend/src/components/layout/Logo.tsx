import { siteConfig } from '../../data/site'

/** Text wordmark in Inter. Replace with an SVG logo when available. */
export function Logo({ className = 'text-2xl' }: { className?: string }) {
  return (
    <span className={`font-sans leading-none font-semibold tracking-tight text-ink ${className}`}>
      {siteConfig.shortName}
      <span className="text-accent">.</span>
    </span>
  )
}

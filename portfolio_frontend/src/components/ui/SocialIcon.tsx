import type { SocialNetwork } from '../../types'

/** Minimal monochrome glyphs (simplified shapes, not official brand marks). */
const paths: Record<SocialNetwork, string> = {
  figma: 'M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm6 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM9 15h3v3a3 3 0 1 1-3-3Z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01',
  linkedin: 'M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm5 5h4v1.5c.6-1 1.9-1.8 3.5-1.8 2.8 0 3.5 1.8 3.5 4.3v7h-4v-6c0-1.2-.4-2-1.6-2-1.3 0-1.9.9-1.9 2.1V20h-3.5z',
  github: 'M12 3a9 9 0 0 0-2.8 17.5c.4.1.6-.2.6-.4v-1.6c-2.5.5-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.6 0c1.7-1.1 2.5-.9 2.5-.9.5 1.3.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A9 9 0 0 0 12 3Z',
  behance: 'M3 6h6a3 3 0 0 1 0 6H3zm0 6h7a3 3 0 0 1 0 6H3zM15 7h5M14 15h7a3.5 3.5 0 1 0-7 0 3.5 3.5 0 0 0 6.5 1.8',
}

export function SocialIcon({ network, className = 'size-4' }: { network: SocialNetwork; className?: string }) {
  const isFilled = network === 'github' || network === 'linkedin'
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[network]} />
    </svg>
  )
}

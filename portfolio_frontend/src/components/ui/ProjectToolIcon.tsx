import type { ProjectToolIconId } from '../../types'

/** Minimal monochrome icons for project tools and stack highlights. */
export function ProjectToolIcon({ icon, className = 'size-5' }: { icon: ProjectToolIconId; className?: string }) {
  switch (icon) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M16 7.5H8.5l.4 4h6.7l-.5 4.8L12 17.3l-3.1-1-.2-2" />
        </svg>
      )
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M8 7.5h8l-.4 4H9.5m5.8 0-.4 4.7-2.9 1-2.9-1-.2-1.8" />
        </svg>
      )
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 9.5v6.2a1.8 1.8 0 0 1-3.3 1" />
          <path d="M17.2 11a1.7 1.7 0 0 0-1.7-1.5c-1 0-1.8.6-1.8 1.5s.6 1.3 1.8 1.6c1.2.3 1.9.8 1.9 1.8s-.8 1.7-2 1.7a2.1 2.1 0 0 1-2-1.3" />
        </svg>
      )
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm6 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM9 15h3v3a3 3 0 1 1-3-3Z" />
        </svg>
      )
    case 'webcomponents':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M7.5 8 3.5 12l4 4" />
          <path d="M16.5 8 20.5 12l-4 4" />
          <path d="M13.5 6.5 10.5 17.5" />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      )
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M7 12h4.2a2.2 2.2 0 1 0-.7 2.8" />
          <path d="m14 9.5 3.5 5m0-5-3.5 5" />
        </svg>
      )
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5c.6 5 4.5 8.9 9.5 9.5-5 .6-8.9 4.5-9.5 9.5-.6-5-4.5-8.9-9.5-9.5 5-.6 8.9-4.5 9.5-9.5Z" />
        </svg>
      )
  }
}

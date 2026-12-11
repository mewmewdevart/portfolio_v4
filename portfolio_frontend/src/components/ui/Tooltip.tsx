import { useEffect, useState, type FocusEvent, type ReactNode } from 'react'

interface TooltipProps {
  /** Visible text shown in the floating tooltip on hover or keyboard focus. */
  label: string
  children: ReactNode
}

/**
 * Accessible floating tooltip following WCAG 1.4.13 (hoverable, visible on
 * keyboard focus-visible, and dismissible with Escape). Visual text is marked
 * aria-hidden so it never duplicates the trigger's accessible label.
 */
export function Tooltip({ label, children }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target.matches(':focus-visible')) setIsOpen(true)
  }

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={handleFocus}
      onBlur={() => setIsOpen(false)}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute bottom-full left-1/2 z-20 mb-2.5 -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1 text-xs font-bold whitespace-nowrap text-white shadow-raised transition-[opacity,translate] duration-200 ease-out before:absolute before:inset-x-0 before:-bottom-3 before:h-3 before:content-[''] ${
          isOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-1.5 opacity-0'
        }`}
      >
        {label}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-ink" />
      </span>
    </div>
  )
}

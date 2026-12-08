import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  /** Kept for compatibility; all sections share the unified 1280px page width so margins stay aligned. */
  width?: 'wide' | 'narrow'
  className?: string
}

const widthClasses = {
  wide: 'max-w-[1280px]',
  narrow: 'max-w-[1280px]',
} as const

/** Shared page container for consistent horizontal bounds and padding across header, sections, and footer. */
export function Container({ children, width = 'wide', className = '' }: ContainerProps) {
  return <div className={`mx-auto w-full px-4 sm:px-6 ${widthClasses[width]} ${className}`}>{children}</div>
}

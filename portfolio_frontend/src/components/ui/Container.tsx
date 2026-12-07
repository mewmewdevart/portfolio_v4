import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  /** 'wide' matches the 1500px showcase grids; 'narrow' keeps header items closer to the center (1100px). */
  width?: 'wide' | 'narrow'
  className?: string
}

const widthClasses = {
  wide: 'max-w-[1500px]',
  narrow: 'max-w-[1100px]',
} as const

/** Shared page container for consistent horizontal bounds and padding. */
export function Container({ children, width = 'wide', className = '' }: ContainerProps) {
  return <div className={`mx-auto w-full px-4 sm:px-6 ${widthClasses[width]} ${className}`}>{children}</div>
}

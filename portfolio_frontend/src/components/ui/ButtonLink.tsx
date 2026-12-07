import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  size?: 'sm' | 'md'
}

const sizeClasses = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-8 py-3 text-sm',
} as const

/** Standardized pill CTA link used across header, skip link, and footer. */
export function ButtonLink({ href, children, size = 'md', className = '', ...props }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full bg-ink font-bold tracking-wider text-white shadow-soft transition-all duration-300 hover:scale-105 hover:bg-ink/90 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

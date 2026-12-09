import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  size?: 'sm' | 'md'
}

const sizeClasses = {
  sm: 'h-10 px-5 text-xs',
  md: 'h-11 min-w-[160px] px-7 text-sm',
} as const

/** Standardized pill CTA link used across header, skip link, and footer. */
export function ButtonLink({ href, children, size = 'md', className = '', ...props }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full bg-ink font-bold tracking-wider text-white shadow-soft transition-[background-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px hover:bg-ink/85 hover:shadow-[0_4px_12px_rgb(0_0_0/0.18)] active:translate-y-0 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

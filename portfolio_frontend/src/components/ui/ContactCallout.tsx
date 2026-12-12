import type { ReactNode } from 'react'
import { EmailPill } from './EmailPill'

interface ContactCalloutProps {
  /** id for the h2, so the surrounding landmark can use aria-labelledby. */
  titleId: string
  title: ReactNode
  description: ReactNode
  /** Extra actions under the e-mail (e.g. the social links in the site footer). */
  children?: ReactNode
}

/**
 * Shared contact block (eyebrow, title, description, e-mail pill) so the site footer and the
 * /links page follow the same type scale, spacing and colors. Render inside a centered flex column.
 */
export function ContactCallout({ titleId, title, description, children }: ContactCalloutProps) {
  return (
    <>
      <p className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">Contato</p>
      <h2 id={titleId} className="mt-3 text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{description}</p>
      <EmailPill className="mt-6" />
      {children}
    </>
  )
}

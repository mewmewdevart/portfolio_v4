import { siteConfig } from '../../data/site'
import { ButtonLink } from './ButtonLink'

interface ResumeButtonProps {
  label?: string
  onClick?: () => void
}

/** Pill CTA button that downloads the resume PDF configured in siteConfig. */
export function ResumeButton({ label = 'Baixar currículo', onClick }: ResumeButtonProps) {
  return (
    <ButtonLink
      href={siteConfig.resumeUrl}
      download
      size="md"
      aria-label={label === 'Baixar currículo' ? undefined : 'Baixar currículo'}
      onClick={onClick}
      className="gap-2"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M8 2.5v8" />
        <path d="M4.5 7.5 8 11l3.5-3.5" />
        <path d="M3 13.5h10" />
      </svg>
      {label}
    </ButtonLink>
  )
}

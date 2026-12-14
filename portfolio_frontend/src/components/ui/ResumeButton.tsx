import { siteConfig } from '../../data/site'
import { ButtonLink } from './ButtonLink'

interface ResumeButtonProps {
  label?: string
  disabled?: boolean
  onClick?: () => void
}

const downloadIcon = (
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
)

/** Pill CTA button that downloads the resume PDF configured in siteConfig. */
export function ResumeButton({ label = 'Baixar currículo', disabled = false, onClick }: ResumeButtonProps) {
  if (disabled) {
    return (
      <button
        type="button"
        disabled
        title="Currículo temporariamente indisponível"
        aria-label={label === 'Baixar currículo' ? undefined : 'Baixar currículo'}
        className="inline-flex h-11 min-w-[160px] cursor-not-allowed items-center justify-center gap-2 rounded-full border border-line bg-bubble px-7 text-sm font-bold tracking-wider text-ink-soft opacity-75"
      >
        {downloadIcon}
        {label}
      </button>
    )
  }

  return (
    <ButtonLink
      href={siteConfig.resumeUrl}
      download
      size="md"
      aria-label={label === 'Baixar currículo' ? undefined : 'Baixar currículo'}
      onClick={onClick}
      className="gap-2"
    >
      {downloadIcon}
      {label}
    </ButtonLink>
  )
}

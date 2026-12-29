import { siteConfig } from '../../data/site'
import { useI18n } from '../../i18n'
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
export function ResumeButton({ label, disabled = false, onClick }: ResumeButtonProps) {
  const { t } = useI18n()
  const resolvedLabel = label ?? t.resume.downloadResume

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        title={t.resume.resumeUnavailable}
        aria-label={label ? t.resume.downloadResume : undefined}
        className="inline-flex h-11 min-w-[160px] cursor-not-allowed items-center justify-center gap-2 rounded-full border border-line bg-bubble px-7 text-sm font-bold tracking-wider text-ink-soft opacity-75"
      >
        {downloadIcon}
        {resolvedLabel}
      </button>
    )
  }

  return (
    <ButtonLink
      href={siteConfig.resumeUrl}
      download
      size="md"
      aria-label={label ? t.resume.downloadResume : undefined}
      onClick={onClick}
      className="gap-2"
    >
      {downloadIcon}
      {resolvedLabel}
    </ButtonLink>
  )
}

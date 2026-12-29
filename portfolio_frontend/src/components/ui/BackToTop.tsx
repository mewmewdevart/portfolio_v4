import { useEffect, useState } from 'react'
import { useI18n } from '../../i18n'

export function BackToTop() {
  const { t } = useI18n()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > window.innerHeight / 2)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href="#conteudo"
      onClick={(event) => {
        event.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      aria-label={t.backToTop.ariaLabel}
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`fixed right-4 bottom-5 z-30 grid size-12 place-items-center rounded-full bg-ink text-white shadow-raised transition-[opacity,translate,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:bg-ink/85 sm:right-6 sm:bottom-6 ${
        isVisible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 15 6-6 6 6" />
      </svg>
    </a>
  )
}

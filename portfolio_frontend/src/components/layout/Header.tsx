import { useEffect, useState, type MouseEvent } from 'react'
import { getProjectById } from '../../data/content'
import { navItems } from '../../data/site'
import { handleSpaLinkClick, useAppRoute } from '../../hooks/useProjectRoute'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { Logo } from './Logo'

interface HeaderProps {
  initialPath?: string
}

export function Header({ initialPath }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollSection, setScrollSection] = useState<string>('')
  const activeRoute = useAppRoute(initialPath)

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (activeRoute) return

    let observer: IntersectionObserver | null = null
    let timerId: number | undefined
    let attempts = 0

    const bindObserver = () => {
      const sectionIds = navItems.map((item) => item.href.replace(/^\/?#/, ''))
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)

      if (sections.length < sectionIds.length && attempts < 15) {
        attempts += 1
        timerId = window.setTimeout(bindObserver, 80)
        return
      }

      if (sections.length === 0) return

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((entry) => entry.isIntersecting)
          if (visible) {
            setScrollSection(`#${visible.target.id}`)
          }
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
      )

      sections.forEach((section) => observer!.observe(section))
    }

    bindObserver()

    const clearOnTop = () => {
      if (window.scrollY < 260) setScrollSection('')
    }
    window.addEventListener('scroll', clearOnTop, { passive: true })

    return () => {
      if (timerId) window.clearTimeout(timerId)
      observer?.disconnect()
      window.removeEventListener('scroll', clearOnTop)
    }
  }, [activeRoute])

  const routeSection =
    activeRoute?.type === 'section'
      ? `#${activeRoute.id}`
      : activeRoute?.type === 'project'
        ? (() => {
            const project = getProjectById(activeRoute.id)
            return project ? `#${project.categoria}` : ''
          })()
        : ''

  const activeSection = routeSection || scrollSection

  const closeMenu = () => setIsMenuOpen(false)

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu()
    handleSpaLinkClick(event)
  }

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu()
    const footer = document.getElementById('contato')
    if (footer) {
      event.preventDefault()
      footer.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-panel via-panel/90 to-panel/0 backdrop-blur-[2px]">
        <Container width="narrow" className="relative flex h-[62px] items-center justify-between">
          <a href="/" aria-label="Ir para o início" onClick={handleNavClick} className="rounded-md px-1">
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <ul className="flex items-center gap-10">
              {navItems.map((item) => {
                const sectionAnchor = `#${item.href.replace(/^\/?#/, '')}`
                const isActive = activeSection === sectionAnchor
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleNavClick}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative text-xs font-medium tracking-[0.18em] text-ink uppercase after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:bg-ink after:transition-transform after:duration-300 ${
                        isActive
                          ? 'after:origin-left after:scale-x-100'
                          : 'after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex">
              <ButtonLink href="#contato" size="md" onClick={handleContactClick}>
                Contato
              </ButtonLink>
            </span>
            <button
              type="button"
              className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-page md:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {isMenuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </Container>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Navegação principal (mobile)"
        hidden={!isMenuOpen}
        className="fixed inset-x-0 top-[62px] bottom-0 z-40 flex flex-col items-center justify-center bg-panel/96 backdrop-blur-md md:hidden"
      >
        <ul className="flex flex-col items-center gap-3 py-6">
          {[...navItems, { label: 'Contato', href: '#contato' as const }].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={item.href === '#contato' ? handleContactClick : handleNavClick}
                className="block rounded-full px-8 py-3 text-base font-medium tracking-[0.25em] text-ink uppercase transition-colors hover:bg-page"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

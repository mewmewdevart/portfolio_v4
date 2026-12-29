import { useEffect, useState, type MouseEvent } from 'react'
import { getSectionIdForCategory } from '../../data/content'
import { handleSpaLinkClick, useAppRoute } from '../../hooks/useProjectRoute'
import { useI18n } from '../../i18n'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { Logo } from './Logo'

interface HeaderProps {
  initialPath?: string
}

export function Header({ initialPath }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollSection, setScrollSection] = useState<string>('')
  const { t, data, getProjectById } = useI18n()
  const { navItems } = data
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

    let frameId = 0

    const updateActiveSection = () => {
      frameId = 0
      const sectionIds = navItems.map((item) => item.href.replace(/^\/?#/, ''))
      const triggerLine = window.innerHeight * 0.38

      let current = `#${sectionIds[0] ?? 'inicio'}`
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = `#${id}`
        }
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        const lastId = sectionIds[sectionIds.length - 1]
        if (lastId && document.getElementById(lastId)) {
          current = `#${lastId}`
        }
      }

      setScrollSection(current)
    }

    const handleScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [activeRoute, navItems])

  const routeSection =
    activeRoute?.type === 'project'
      ? (() => {
        const project = getProjectById(activeRoute.id)
        return project ? `#${getSectionIdForCategory(project.categoria)}` : ''
      })()
      : activeRoute?.type === 'projects' && activeRoute.section
        ? `#${activeRoute.section}`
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
          <a href="/" aria-label={t.header.homeAriaLabel} onClick={handleNavClick} className="rounded-md px-1">
            <Logo />
          </a>

          <nav aria-label={t.header.mainNavLabel} className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <ul className="flex items-center gap-6 xl:gap-10">
              {navItems.map((item) => {
                const sectionAnchor = `#${item.href.replace(/^\/?#/, '')}`
                const isActive = activeSection === sectionAnchor
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      data-label={item.label}
                      onClick={handleNavClick}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative inline-flex flex-col items-center whitespace-nowrap text-xs tracking-[0.18em] text-ink uppercase before:block before:h-0 before:overflow-hidden before:font-bold before:invisible before:content-[attr(data-label)] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:bg-ink after:transition-transform after:duration-300 ${isActive
                          ? 'font-bold after:origin-left after:scale-x-100'
                          : 'font-medium after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100'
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
            <LanguageSwitcher />
            <span className="hidden lg:inline-flex">
              <ButtonLink href="#contato" size="md" onClick={handleContactClick}>
                {t.header.contactCta}
              </ButtonLink>
            </span>
            <button
              type="button"
              className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-page lg:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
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
        aria-label={t.header.mobileNavLabel}
        hidden={!isMenuOpen}
        className="fixed inset-x-0 top-[62px] bottom-0 z-40 flex flex-col items-center justify-center bg-panel/96 backdrop-blur-md lg:hidden"
      >
        <ul className="flex flex-col items-center gap-3 py-6">
          {navItems.map((item) => {
            const sectionAnchor = `#${item.href.replace(/^\/?#/, '')}`
            const isActive = activeSection === sectionAnchor
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block rounded-full px-8 py-3 text-base tracking-[0.25em] text-ink uppercase transition-colors hover:bg-page ${isActive ? 'bg-page font-bold' : 'font-medium'
                    }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
          <li>
            <a
              href="#contato"
              onClick={handleContactClick}
              className="block rounded-full px-8 py-3 text-base font-medium tracking-[0.25em] text-ink uppercase transition-colors hover:bg-page"
            >
              {t.header.contactCta}
            </a>
          </li>
        </ul>
      </nav>
    </>
  )
}

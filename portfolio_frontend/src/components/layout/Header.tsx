import { useEffect, useState, type MouseEvent } from 'react'
import { navItems } from '../../data/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { Logo } from './Logo'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu()
    if (!window.location.hash.startsWith('#/projeto/')) return
    const footer = document.getElementById('contato')
    if (footer) {
      event.preventDefault()
      footer.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-panel/70 backdrop-blur-md">
      <Container width="narrow" className="relative flex h-[62px] items-center justify-between">
        <a href="#inicio" aria-label="Ir para o início" className="rounded-md px-1">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative text-xs font-medium tracking-[0.18em] text-ink uppercase after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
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
            className="grid size-10 place-items-center rounded-full text-ink md:hidden"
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

      <nav id="mobile-menu" aria-label="Navegação principal (mobile)" hidden={!isMenuOpen} className="bg-panel md:hidden">
        <ul className="flex flex-col items-center gap-1 py-6">
          {[...navItems, { label: 'Contato', href: '#contato' as const }].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={item.href === '#contato' ? handleContactClick : closeMenu}
                className="block px-6 py-3 text-sm font-medium tracking-[0.25em] text-ink uppercase"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

import { siteConfig, skillGroups, socialLinks } from '../data/site'
import { prefersReducedMotion } from './motion'

export const STAMP_RAIN_EVENT = 'mew:stamp-rain'

declare global {
  interface Window {
    mew?: () => string
    stats?: () => string
  }
}

const ASCII_CAT = [
  '  /\\_/\\  ',
  ' ( o.o ) ',
  '  > ^ <  ',
].join('\n')

function printBanner() {
  console.log(
    `%c${ASCII_CAT}\n%c ${siteConfig.shortName}. %c ${siteConfig.role} `,
    'color: #bc46f0; font-family: monospace; font-size: 13px; font-weight: bold; line-height: 1.25;',
    'background: #333333; color: #ffffff; padding: 3px 8px; border-radius: 999px; font-weight: bold; font-size: 12px;',
    'color: #7b16a6; font-weight: bold; font-size: 12px;',
  )
  console.log(
    '%cEi, dev curioso(a)! Digite %cmew()%c ou %cstats()%c aqui no console ✨',
    'color: #525252; font-size: 12px;',
    'background: #ead7ef; color: #7b16a6; padding: 1px 6px; border-radius: 4px; font-family: monospace; font-weight: bold;',
    'color: #525252; font-size: 12px;',
    'background: #ead7ef; color: #7b16a6; padding: 1px 6px; border-radius: 4px; font-family: monospace; font-weight: bold;',
    'color: #525252; font-size: 12px;',
  )
}

function runStatsCommand(): string {
  const mainStack = skillGroups[0]?.items.slice(0, 6).join(' · ') ?? 'React · Angular · TypeScript'
  const qualityStack = skillGroups[1]?.items.slice(0, 4).join(' · ') ?? 'WCAG · Core Web Vitals · SEO/AEO'
  const linkedIn = socialLinks.find((link) => link.network === 'linkedin')?.url ?? ''
  const github = socialLinks.find((link) => link.network === 'github')?.url ?? ''

  console.group('%c⚔️ Ficha RPG · Larissa (MewMewDevArt)', 'color: #7b16a6; font-weight: bold; font-size: 13px;')
  console.log('%cClasse:%c Frontend Software Developer @ F1RST (Santander)', 'font-weight: bold; color: #333;', 'color: #525252;')
  console.log('%cGuilda / Base:%c São Paulo, Brasil', 'font-weight: bold; color: #333;', 'color: #525252;')
  console.log('%cEquipamento:%c ' + mainStack, 'font-weight: bold; color: #333;', 'color: #525252;')
  console.log('%cPassivas:%c ' + qualityStack, 'font-weight: bold; color: #333;', 'color: #525252;')
  console.log(
    '%cConquistas:%c\n  🏆 1º Lugar — Google AI x DEV Portfolio Challenge\n  🥇 3x 1º Lugar — Desafios FIAP (Mutirão, Khipu, Aurora)\n  🐧 Common Core — 42 São Paulo',
    'font-weight: bold; color: #333;',
    'color: #525252;',
  )
  console.log('%cPortais:%c GitHub: ' + github + ' | LinkedIn: ' + linkedIn, 'font-weight: bold; color: #333;', 'color: #7b16a6;')
  console.groupEnd()

  return '😺 Ficha exibida! Experimente mew() também.'
}

function runMewCommand(): string {
  if (prefersReducedMotion()) {
    console.log('%c🐾 Miau! (animação reduzida ativa nas preferências do sistema)', 'color: #7b16a6; font-weight: bold;')
    return '😺 Miau!'
  }

  window.dispatchEvent(new CustomEvent(STAMP_RAIN_EVENT))
  console.log('%c🐾 Miau! Chuva de carimbos roxos ativada na tela ✨', 'color: #bc46f0; font-weight: bold; font-size: 12px;')
  return '🐾 Miau!'
}

let initialized = false

/** Registers the DevTools console greeting and secret `mew()` / `stats()` commands once in the browser. */
export function initConsoleEasterEgg() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  window.stats = runStatsCommand
  window.mew = runMewCommand
  printBanner()
}

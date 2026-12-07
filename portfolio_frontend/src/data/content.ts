import auroraImg from '../assets/projects/web/autora/printscreen-aurora.webp'
import khipuImg from '../assets/projects/web/khipu/printscreen-khipu.webp'
import mutiraoImg from '../assets/projects/web/mutirao/printscreen-mutirao.webp'
import hitItBackImg from '../assets/projects/web/sue-the-real/printscreen-hit-it-back.webp'
import oneBeatMinImg from '../assets/projects/web/sue-the-real/printscreen-one-beat-min.webp'
import type { ShowcaseItem, ShowcaseSectionConfig } from '../types'

const designWorks: ShowcaseItem[] = [
  {
    id: 'design-fotonui',
    title: '[ Design System ] FotonUI - Clarke Energia',
    caption: 'Figma, Design Tokens, Componentes UI, React',
    imageLabel: 'Biblioteca de componentes FotonUI no Figma e React',
    url: 'https://www.behance.net/mewmewdevart',
  },
  {
    id: 'design-pixel-art',
    title: '[ Pixel Art ] Identidades Visuais - MewMew',
    caption: 'Direção de Arte, Branding para Streamers',
    imageLabel: 'Assets criativos e pixel art para streamers e criadores',
    url: 'https://www.behance.net/mewmewdevart',
  },
  {
    id: 'design-iemanja',
    title: '[ Game Design ] Defenda a Festa de Iemanjá - Spin Academics',
    caption: 'Pixel Art, Tower Defense · Melhor Tema e Diversidade',
    imageLabel: 'Tela do jogo educativo Defenda a Festa de Iemanjá em pixel art',
    url: 'https://github.com/mewmewdevart',
  },
  {
    id: 'design-mondness',
    title: '[ Game Design ] Mondness - GAMERella Game Jam',
    caption: 'Game Design, UI · Projeto Premiado',
    imageLabel: 'Arte e interface do jogo Mondness na GAMERella Game Jam',
    url: 'https://github.com/mewmewdevart',
  },
  {
    id: 'design-reino-felino',
    title: '[ Game Design ] Reino Felino - Brasil Game Show',
    caption: 'Game Design, Arte 2D · Selecionado BGS 2019',
    imageLabel: 'Ilustração e gameplay do jogo Reino Felino',
    url: 'https://github.com/mewmewdevart',
  },
  {
    id: 'design-csstober',
    title: '[ CSS Art ] 42CSSTober & Ilustrações - CodePen',
    caption: 'HTML, CSS Puro, Microinterações',
    imageLabel: 'Ilustrações e experimentos visuais feitos com CSS puro',
    url: 'https://codepen.io/mewmewdevart',
  },
]

const projects: ShowcaseItem[] = [
  {
    id: 'web-mutirao-gs-2026',
    title: '[ Landing Page & Dashboard ] Mutirão - Citizen Tech, FIAP',
    caption: 'HTML/CSS/JS, Acessibilidade, Chatbot',
    image: mutiraoImg,
    imageLabel: 'Miniatura da Landing Page e Dashboard do projeto Mutirão - Citizen Tech, FIAP',
    url: 'https://github.com/mewmewdevart/CitizenTechFIAPChallenge',
  },
  {
    id: 'web-khipu-guaraci',
    title: '[ Portal Institucional ] Khipu - VR Code Arena, FIAP',
    caption: 'HTML/CSS/JS, Acessibilidade, Chatbot',
    image: khipuImg,
    imageLabel: 'Miniatura do Portal Institucional Khipu - Guaraci, VR Code Arena',
    url: 'https://github.com/mewmewdevart',
  },
  {
    id: 'web-aurora-fiap',
    title: '[ Landing Page ] Aurora - Enterprise Challenge, FIAP',
    caption: 'HTML/CSS/JS, Acessibilidade, VLibras',
    image: auroraImg,
    imageLabel: 'Miniatura da Landing Page do projeto Aurora - People Analytics, FIAP',
    url: 'https://github.com/mewmewdevart',
  },
  {
    id: 'web-one-beat-min',
    title: '[ Landing Page ] One Beat Min - Sue The Real',
    caption: 'React, Acessibilidade, i18n',
    image: oneBeatMinImg,
    imageLabel: 'Miniatura da Landing Page do jogo One Beat Min - Sue The Real',
    url: 'https://suethereal.com.br/',
  },
  {
    id: 'web-hit-it-back',
    title: '[ Landing Page ] Hit It Back - Sue The Real',
    caption: 'React, Acessibilidade, SEO',
    image: hitItBackImg,
    imageLabel: 'Miniatura da Landing Page do jogo Hit It Back - Sue The Real',
    url: 'https://suethereal.com.br/',
  },
  {
    id: 'web-retro-portfolio',
    title: '[ Portfólio Interativo ] Retrô OS & RPG - Google AI x DEV',
    caption: 'React 19, TypeScript, XState, WCAG · 1º Lugar',
    imageLabel: 'Portfólio web gamificado retrô com acessibilidade WCAG',
    url: 'https://github.com/mewmewdevart/DevCommunityPortfolioChallenge2026',
  },
  {
    id: 'web-baas-santander',
    title: '[ Portal Corporativo ] Developer Portal BaaS - F1RST, Santander',
    caption: 'Angular, TypeScript, SEO/AEO, WCAG',
    imageLabel: 'Portal do Desenvolvedor BaaS do Santander',
    url: 'https://www.linkedin.com/in/mewmewdevart/',
  },
  {
    id: 'web-governanca-wcag',
    title: '[ Microfrontends ] Auditoria WCAG & Pixel Perfect - F1RST, Santander',
    caption: 'Module Federation, Angular, ABNT NBR 17225',
    imageLabel: 'Microfrontends de governança e auditoria de acessibilidade',
    url: 'https://www.linkedin.com/in/mewmewdevart/',
  },
  {
    id: 'web-clarke-marketplace',
    title: '[ Marketplace & Site ] Plataforma Web - Clarke Energia',
    caption: 'React, TypeScript, Radix UI, Tailwind, Cypress',
    imageLabel: 'Plataforma Marketplace e site institucional da Clarke Energia',
    url: 'https://www.linkedin.com/in/mewmewdevart/',
  },
]

const openSourceRepos: ShowcaseItem[] = [
  {
    id: 'repo-dev-challenge',
    title: '[ Repositório ] DevCommunityPortfolioChallenge2026 - GitHub',
    caption: 'React 19, TypeScript, XState · Vencedor Google AI x DEV',
    imageLabel: 'Repositório DevCommunityPortfolioChallenge2026 no GitHub',
    url: 'https://github.com/mewmewdevart/DevCommunityPortfolioChallenge2026',
  },
  {
    id: 'repo-portfolio-v2',
    title: '[ Repositório ] portfolio_v2 - GitHub',
    caption: 'React, TypeScript, Arquitetura Frontend',
    imageLabel: 'Repositório portfolio_v2 no GitHub',
    url: 'https://github.com/mewmewdevart/portfolio_v2',
  },
  {
    id: 'repo-github-profile',
    title: '[ Open Source ] Projetos 42 & Templates - GitHub',
    caption: 'C, Angular, CSS Art e Experimentos Web',
    imageLabel: 'Perfil GitHub de Larissa Cristina Benedito',
    url: 'https://github.com/mewmewdevart',
  },
]

const articles: ShowcaseItem[] = [
  {
    id: 'article-retro-portfolio',
    title: '[ Artigo ] Accessible Retro Gamified Portfolio - DEV.to',
    caption: 'Artigo técnico · Vencedora do Google AI x DEV Challenge',
    imageLabel: 'Artigo sobre portfólio gamificado retrô e acessível no DEV.to',
    url: 'https://dev.to/mewmewdevart',
  },
  {
    id: 'article-seo-aeo',
    title: '[ Documentação ] Diretriz Global de SEO/AEO - Santander',
    caption: 'Documentação oficial · Indexação, Semântica e Web Vitals',
    imageLabel: 'Iniciativa técnica de SEO e AEO no Santander Global',
    url: 'https://www.linkedin.com/in/mewmewdevart/',
  },
  {
    id: 'article-codepen',
    title: '[ Laboratório ] Creative Coding & CSS Art - CodePen',
    caption: 'Experimentos interativos de UI, animação e CSS',
    imageLabel: 'Experimentos interativos e CSS Art no CodePen',
    url: 'https://codepen.io/mewmewdevart',
  },
]

export const showcaseSections: ShowcaseSectionConfig[] = [
  { id: 'web', title: 'Web Site', subtitle: 'Produtos digitais, portais e landing pages', effect: 'wipe', tone: 'muted', items: projects },
  { id: 'design', title: 'Design', subtitle: 'Design Systems, interfaces e jogos', effect: 'wipe', tone: 'white', items: designWorks },
  { id: 'oss', title: 'OSS', subtitle: 'Projetos e código aberto no GitHub', effect: 'wipe', tone: 'muted', items: openSourceRepos },
  { id: 'blog', title: 'Blog', subtitle: 'Artigos, conquistas e experimentos', effect: 'wipe', tone: 'white', items: articles },
]

<div align="center">
  <img width="140" alt="Logotipo MewMewDevArt — Portfólio v4" src="https://github.com/user-attachments/assets/039a5510-34c5-4a07-99f2-1e897a962ca1" />
  <h1>MewMewDevArt · Portfólio v4</h1>
  <h3>Desenvolvimento Front-end, Design Visual e Microinterações com GSAP.</h3>
  <p><b>Projeto autoral de <a href="https://github.com/mewmewdevart">Larissa C. Benedito</a> · React · TypeScript · Tailwind CSS · GSAP</b></p>
  <p>Quarta versão do meu portfólio pessoal, construída com arquitetura modular, design tokens padronizados, acessibilidade em primeiro plano e animações leves com GSAP.</p>
  <p>
    <a href="https://github.com/mewmewdevart/portfolio_v4">Repositório no GitHub</a> ·
    <a href="#-como-executar-localmente">Executar localmente</a> ·
    <a href="#-estrutura-do-projeto">Estrutura do código</a> ·
    <a href="./LICENSE">Licença MIT</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-BC46F0?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-BC46F0?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-BC46F0?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/GSAP-3-BC46F0?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP 3" />
  </p>
</div>

<br>

> [!NOTE]
> Este repositório contém a estrutura base e os placeholders visuais do **Portfólio v4**. Os arquivos de conteúdo e configuração ficam centralizados em [`portfolio_frontend/src/data/`](./portfolio_frontend/src/data/) para facilitar a troca por projetos, imagens e links reais.

## 📌 Resumo do Projeto

O **Portfólio v4** é um projeto autoral desenvolvido por **Larissa C. Benedito (MewMewDevArt)** para apresentar trabalhos de **Design**, **Web Site**, **OSS (Código aberto)** e **Blog** em uma interface limpa, responsiva e modular.

A arquitetura separa **tokens visuais**, **dados tipados**, **componentes reutilizáveis de UI** e **seções dirigidas por configuração**, evitando duplicação de layout e mantendo espaçamento, tipografia e interações previsíveis em toda a página.

## ✨ Principais Recursos e Arquitetura

- **Abertura e controle de rolagem (`IntroCurtain` + `main.tsx`):** cortina inicial com revelação do wordmark em fonte *handwriting* (`Caveat`) sobre painéis que deslizam lateralmente. Ao recarregar a página (`F5`), `history.scrollRestoration = 'manual'` garante o início sempre no topo e o scroll permanece bloqueado até o término da abertura (com `scrollbar-gutter: stable` para evitar saltos horizontais).
- **Hero com mascote interativo (`HeroSection`):** card central com animação de entrada sincronizada à cortina, mascote animado em repouso e balão de mensagens que alterna ao clicar.
- **Grids laterais padronizados (`TopPanel`, `Footer`, `TileField`, `MiniTile`):** a coluna central do topo (`740px`) e a do rodapé (`400px`) são ladeadas por grids fixos de 3 colunas (`[2, 1]`, `[1, 1, 1]`, `[1, 2]`) com revelação escalonada no scroll e suporte a imagens placeholder compartilhadas.
- **Seções de portfólio modulares (`ShowcaseSection`, `ShowcaseCard`, `SectionTitle`):** todas as seções de grade (**Design**, **Web Site**, **OSS** e **Blog**) são declaradas em [`content.ts`](./portfolio_frontend/src/data/content.ts) e renderizadas por um único componente genérico dentro de um `Container` de `1500px`, com títulos animados (`roll`, `wipe`, `drop`).
- **Carimbo interativo ao clicar (`ClickStamp`):** clicar fora de links e controles interativos carimba o logotipo SVG na cor de destaque (`#bc46f0`) no ponto exato da página, alternando a cada clique entre duas coreografias GSAP — explosão de **estrelas** e explosão de **bolinhas** — antes de desaparecer suavemente.
- **Redes sociais com identidade de marca e tooltip acessível (`SocialLinks`, `Tooltip`):** botões para **Figma**, **Instagram**, **LinkedIn**, **GitHub** e **Behance** com transição para a cor oficial da marca no hover/foco e tooltip acessível compatível com **WCAG 1.4.13** (abre no hover e `:focus-visible`, permanece visível ao passar o cursor sobre o balão e fecha com `Escape`).

## 📁 Estrutura do Projeto

```text
portfolio_v4/
├── portfolio_frontend/
│   ├── public/
│   │   ├── favicon_io/          # Favicons (.ico, PNG 16/32/180/192/512) e site.webmanifest
│   │   ├── images/
│   │   │   └── placeholder.svg  # Imagem placeholder padrão dos cards e tiles
│   │   ├── image_profile.png    # Imagem de perfil
│   │   ├── logo.svg             # Logotipo SVG utilizado no cabeçalho e no carimbo
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/          # Header, Logo, IntroCurtain, TopPanel, SkipLink, Footer
│   │   │   ├── sections/        # HeroSection, AboutSection, ShowcaseSection
│   │   │   └── ui/              # ButtonLink, ClickStamp, Container, ExternalLink, MiniTile,
│   │   │                        # PlaceholderImage, SectionTitle, ShowcaseCard, SocialIcon,
│   │   │                        # SocialLinks, TileField, Tooltip, BackToTop
│   │   ├── data/
│   │   │   ├── content.ts       # Listas de itens e configuração de showcaseSections
│   │   │   └── site.ts          # Metadados do perfil, navegação, habilidades e redes sociais
│   │   ├── hooks/
│   │   │   └── useScrollReveal.ts
│   │   ├── lib/
│   │   │   └── gsap.ts          # Registro central do GSAP/ScrollTrigger e queries de movimento
│   │   ├── styles/
│   │   │   └── index.css        # Design tokens (@theme), base acessível e prefers-reduced-motion
│   │   ├── types/
│   │   │   └── index.ts         # Interfaces TypeScript compartilhadas
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── LICENSE                      # Licença MIT
└── README.md
```

## 🎨 Design Tokens e Padronização

Todos os tokens ficam centralizados no bloco `@theme` de [`index.css`](./portfolio_frontend/src/styles/index.css):

| Categoria | Tokens principais | Uso no projeto |
| :--- | :--- | :--- |
| **Tipografia** | `--font-sans` (`Inter Variable`), `--font-script` (`Caveat`) | Interface geral em **Inter**; wordmark da abertura, cabeçalho e Hero em **Caveat** |
| **Superfícies** | `--color-page` (`#f9f9f9`), `--color-panel` (`#ffffff`), `--color-tile` (`#f3f3f3`), `--color-bubble` (`#ebebeb`) | Alternância de faixas entre seções, cards, tiles e balão do mascote |
| **Texto e linhas** | `--color-ink` (`#333333`), `--color-ink-soft` (`#666666`), `--color-ink-muted` (`#999999`), `--color-line` (`#e6e6e6`) | Hierarquia de contraste, metadados e divisores da tabela de habilidades |
| **Destaque (Accent)** | `--color-accent` (`#bc46f0`), `--color-accent-soft` (`#ead7ef`) | Ponto do wordmark, seleção de texto, foco de teclado e carimbos de clique |
| **Raios e sombras** | `--radius-card` (`1.5rem`), `--radius-tile` (`1rem`), `--radius-control` (`0.75rem`) | Escala consistente entre Hero, cards de grade, tiles e controles |

### Acessibilidade

- **Movimento reduzido:** todas as animações GSAP usam `gsap.matchMedia()` com `(prefers-reduced-motion: no-preference)`, além do fallback CSS `@media (prefers-reduced-motion: reduce)`.
- **Navegação por teclado:** link *Pular para o conteúdo* (`SkipLink`), `:focus-visible` destacado com `--color-accent`, menu mobile com fechamento por `Escape` e tooltips dispensáveis por `Escape`.
- **Semântica e links externos:** regiões (`header`, `main`, `section`, `footer`), `aria-labelledby` por seção e componente `ExternalLink` anunciando `(abre em uma nova aba)` para leitores de tela.

## 🛠️ Tecnologias Utilizadas

- **React 19** (`19.3.1`) e **TypeScript** (`~6.0.3`)
- **Vite** (`8.4.0`) com `@vitejs/plugin-react`
- **Tailwind CSS** (`4.3.5`) via `@tailwindcss/vite`
- **GSAP** (`3.15.1`) e **@gsap/react** (`2.1.2`) com `ScrollTrigger`
- **Fontsource:** `@fontsource-variable/inter` e `@fontsource/caveat`
- **ESLint** (`10.15.0`) com `typescript-eslint`, `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`

## 🚀 Como Executar Localmente

**Pré-requisitos:** Git e **Node.js 20+** com `npm`.

1. Clone o repositório e acesse a pasta do front-end:

   ```bash
   git clone https://github.com/mewmewdevart/portfolio_v4.git
   cd portfolio_v4/portfolio_frontend
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

### Scripts disponíveis em `portfolio_frontend/`

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com Vite |
| `npm run build` | Executa a checagem de tipos (`tsc -b`) e gera o bundle de produção (`vite build`) |
| `npm run lint` | Roda o ESLint em todo o projeto |
| `npm run preview` | Pré-visualiza localmente o build gerado em `dist/` |

## 👩‍💻 Autoria e Licença

Projeto autoral idealizado e desenvolvido por **Larissa C. Benedito** ([`@mewmewdevart`](https://github.com/mewmewdevart)).

Distribuído sob a licença **MIT** — consulte [LICENSE](./LICENSE) para mais detalhes.

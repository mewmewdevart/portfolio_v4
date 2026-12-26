---
titulo: Retrô OS & RPG - Google AI x DEV
subtitulo: Portfólio jogável que une um sistema operacional retrô a uma sala em pixel art 2D, vencedor do desafio global do Google AI com a DEV Community.
tipo: Desafio
selo: 1º Lugar
destaque: true
ordem: 4
formato: Portfólio Interativo
contexto: Google AI × DEV · New Year, New You Portfolio Challenge
papel: "Projeto autoral: conceito, pixel art e desenvolvimento"
ano: 2026
skills: [React, TypeScript, Tailwind, XState]
site: https://devcommunityportfoliochallenge2026-574008284484.us-central1.run.app/
codigo: https://github.com/mewmewdevart/DevCommunityPortfolioChallenge2026
ferramentas:
  Interface e arquitetura:
    - react: React 19 com Context
    - typescript: Modo strict no estado do sistema
    - vite: Build e desenvolvimento rápido
    - tailwind: Tailwind CSS v4 com BEM
  Estado, idiomas e qualidade:
    - xstate: Boot e estado das janelas
    - i18next: Português, inglês e espanhol
    - vitest: Testes da lógica crítica
    - pwa: Instalável e com suporte offline
  Apoio com IA do Google:
    - gemini: Dúvidas rápidas e solução de problemas
    - aistudio: Ajudou a moldar a base do projeto
    - antigravity: Organização e estabilidade do código
capa: Logo do Portfolio WebXP em pixel art sobre fundo escuro
---

## Sobre

Eu ainda lembro da primeira vez que mexi em um computador e em um videogame. Parecia mágica: os sons, as cores, a sensação de que dava para explorar em vez de só consumir. Anos depois, já trabalhando com front-end, percebi algo desconfortável: a maioria dos portfólios não passa mais essa sensação. São limpos, minimalistas, tecnicamente corretos e, ao mesmo tempo, fáceis de esquecer.

Foi dessa inquietação que nasceu este projeto, criado em janeiro para o New Year, New You Portfolio Challenge, promovido pelo Google AI em parceria com a DEV Community. Em vez de um portfólio tradicional, construí um jogo 2D top-down com pixel art feita à mão e muito CSS: você anda pelo meu quarto, interage com os objetos ao redor e me conhece de um jeito mais leve e humano. O computador liga um sistema inspirado no Windows 95, com tela de boot, login e área de trabalho; o videogame abre um console inspirado no PlayStation 2, com os projetos salvos num Memory Card; e a mochila guarda o currículo.

Sou formada em Jogos Digitais, estudei na 42 São Paulo e, mesmo sem trabalhar na indústria de games, o pensamento de game design está sempre presente no meu trabalho, principalmente em UX, interação, feedback e narrativa. Este projeto foi o lugar onde tudo isso se encontrou: pixel art, front-end, acessibilidade e SEO. O portfólio ficou em 1º lugar entre mais de 300 inscrições do mundo todo.

## Problema

A pergunta que guiou o projeto foi simples: para onde foi a diversão?

Um portfólio costuma ser uma lista de links que a pessoa lê por alguns segundos e fecha. Eu queria algo que convidasse a explorar, com sons, personagens e pequenas descobertas, sem transformar a visita em um obstáculo para quem só quer ver o currículo.

E tinha um desafio maior por trás disso: interfaces de jogo e desktops de arrastar e soltar são, por natureza, pensados para mouse e visão. Fazer algo interativo não podia significar fazer algo inacessível.

## Decisões

### Uma sala para explorar, mas com atalhos para quem tem pressa

Nem todo mundo que visita um portfólio quer jogar. Recrutadores, por exemplo, muitas vezes só precisam do currículo e de alguns projetos.

- Um portfólio tradicional em páginas, com o jogo como um extra

Logo depois da tela inicial, a pessoa escolhe a própria jornada: Experiência Completa, Currículo, Sistema Operacional ou Videogame. Quem quer brincar entra no quarto; quem tem pressa vai direto ao que precisa. Antes disso, links de atalho ("pular para o desktop", "pular para o videogame", "pular para o currículo") já aparecem para quem navega pelo teclado.

![Tela Select your Journey com quatro opções em pixel art: Full Experience, Resume, Operating System e Video Game](jornadas.webp "Quatro níveis de imersão: cada pessoa decide quanto quer brincar.")

### Um sistema de janelas feito do zero

O desktop precisava se comportar como um sistema de verdade: janelas que abrem, minimizam, maximizam, ganham foco e se sobrepõem, com Bloco de Notas, Paint, leitor de projetos e outros programas abertos ao mesmo tempo. Com tantos estados combinados, os bugs ficam difíceis de rastrear.

- Usar uma biblioteca pronta de componentes de interface

Gerenciador de janelas próprio, sem bibliotecas de UI de terceiros, cuidando de foco, arrastar, redimensionar, empilhamento (z-index) e navegação por teclado. O estado é dividido em contextos especializados (anúncios para leitor de tela, idioma, sons, sistema de arquivos virtual com persistência e o próprio sistema operacional), e a sequência de boot e o estado das janelas viraram máquinas de estado com XState, testadas com Vitest.

![Área de trabalho do Retrô OS com as janelas Reader 1.0, Notepad e Paint abertas ao mesmo tempo e a barra de tarefas mostrando cada programa](janelas.webp "Várias janelas abertas ao mesmo tempo: a ativa ganha a barra azul, as outras ficam em cinza, e a barra de tarefas acompanha tudo.")

### Um mapa pensado como grade, inspirado no so_long

Movimento, colisões e interações em um mundo 2D podem virar uma bagunça de coordenadas e exceções.

A lógica do mapa nasceu do so_long, um projeto que fiz na 42 São Paulo, em que os mapas são grades de caracteres. Com regras simples e previsíveis, ficou mais fácil entender e manter movimento, colisões, interações e até os estados de acessibilidade do jogo: os objetos com que dá para interagir ganham um contorno, e cada passo bloqueado ou objeto próximo é anunciado para leitores de tela.

![Quarto em pixel art visto de cima, com a personagem no tapete, o computador, o videogame e a mochila destacados com contorno branco e dois gatos na cama](quarto.webp "Computador, videogame e mochila ganham contorno para mostrar que são interativos.")

### Interativo não pode significar inacessível

Acessibilidade foi um pilar desde o primeiro dia (ou melhor, desde o quarto dia, que foi quando comecei o desafio, haha).

Navegação completa por teclado, indicadores de foco de alto contraste, roving tabindex em grades e menus, armadilha de foco em diálogos, regiões `aria-live` para avisos como "caminho bloqueado", HTML semântico com ARIA só quando realmente necessário e rótulos traduzidos. Sons, animações e o efeito CRT podem ser desligados, respeitando as preferências de quem visita. E a própria janela de boas-vindas do sistema documenta essas decisões, em abas de arquitetura, acessibilidade e performance.

![Janela Welcome do Retrô OS aberta na aba Accessibility, listando conformidade com a WCAG 2.1, suporte a leitor de tela e navegação por teclado](acessibilidade.webp "A janela de boas-vindas funciona como documentação: arquitetura, acessibilidade e performance explicadas dentro do próprio sistema.")

### Conteúdo novo sem mexer no código

Um portfólio precisa crescer junto com quem o mantém, e editar componentes a cada projeto novo não escala.

Arquitetura híbrida por features e Atomic Design, com a lógica separada dos componentes de interface. Adicionar um jogo novo ao videogame ou um projeto novo à pasta do desktop é só criar um arquivo Markdown em um formato definido, com suporte aos três idiomas do projeto.

![Tela de Memory Card no estilo PlayStation 2 mostrando o save Double Vision com tags, descrição e botões Play e View Code, e os slots Kerby Game e Snake abaixo](memory-card.webp "Cada jogo do videogame é um save no Memory Card, gerado a partir de um arquivo Markdown, com tags, descrição e atalhos para jogar ou ver o código.")

## Destaques

- Jogo 2D top-down com pixel art feita à mão: dá para andar pelo quarto, interagir com os objetos e com os gatos, e conversar com diálogos no estilo visual novel.
- Sistema inspirado no Windows 95 com tela de boot, login, menu Iniciar e nove programas, entre eles Bloco de Notas, Calculadora, Paint, Câmera, Messenger e um assistente.
- Pasta de projetos com arquivos .md de verdade, abertos em um leitor próprio, o Reader 1.0.
- Console "MewStation 2" com abertura inspirada no PlayStation 2, Memory Card navegável pelas setas e botões ✕, △ e ○; o ✕ abre o jogo escolhido.
- Currículo em formato de folha de caderno, acessível direto da tela de jornadas.
- React 19, Vite, TypeScript em modo strict, Tailwind CSS v4 com BEM, XState, React Context e testes com Vitest.
- Internacionalização com react-i18next em inglês, português e espanhol, incluindo os textos de acessibilidade.
- PWA instalável que avisa quando está pronto para funcionar offline, code-splitting com React.lazy, SEO com JSON-LD e monitoramento de Web Vitals.
- Ferramentas do Google AI no processo (Gemini, AI Studio e Antigravity) para ideação, geração de sons, refinamento de texto, tradução e revisões de acessibilidade, sem substituir as decisões de design e desenvolvimento.

## Resultados

- **1º lugar** entre 300+ portfólios inscritos
- **4** jornadas: completa, currículo, desktop e videogame
- **3** idiomas: PT-BR, EN e ES
- **WCAG 2.1** teclado, foco e leitor de tela

## Reflexão

Esse projeto me levou de volta a um lugar que eu gosto muito: o encontro entre tecnologia e arte. Fazia tempo que eu não desenhava em pixel art, e ver o quarto, os gatos e os objetos ganhando vida, passo a passo, foi uma das partes mais gostosas de todo o processo.

Também foi uma oportunidade de revisitar e aprofundar conhecimentos em acessibilidade, PWA, otimização de performance e separação de componentes, e de provar para mim mesma que dá para fazer algo divertido.

Por fim, teve uma parte que não aparece na tela: continuar o projeto apesar de desafios pessoais que quase me fizeram desistir. A persistência acabou virando parte da história também.

## Galeria

### Tela inicial

![Tela inicial do Portfolio WebXP com o título em pixel art e o convite para pressionar qualquer tecla](hover.webp)

### Boot do sistema

![Tela preta de boot no estilo DOS com as mensagens Starting Windows, teste de memória e a frase I prefer Linux but windows makes me feel nostalgic](boot.webp "Sequência de boot no estilo DOS, com uma piadinha no meio: prefiro Linux, mas o Windows me dá nostalgia.")

### Janela de boas-vindas

![Área de trabalho com a janela de boas-vindas aberta, ícones de Câmera, Projetos e Lixeira, o assistente em forma de clipe e a barra de tarefas com o botão Iniciar](desktop.webp "Área de trabalho com ícones, menu Iniciar, barra de tarefas e o assistente que convida a mandar uma mensagem.")

### Projetos em Markdown

![Janela Projects do Retrô OS listando os arquivos 42Projects-en.md, CSS4fun-en.md, InstitutionalClarke-en.md e SueTheReal-en.md](pasta-projetos.webp "A pasta Projetos lista os arquivos Markdown de cada case, abertos no Reader 1.0.")

### MewStation 2

![Abertura do console MewStation 2 com blocos em perspectiva e o texto Mew computer entertainment](mewstation.webp "Abertura do videogame em homenagem à inicialização do PlayStation 2.")

### Currículo

![Currículo da Larissa em formato de folha de caderno sobre a tela de jornadas, com resumo e experiências profissionais](curriculo.webp "Currículo em folha de caderno, acessível direto da escolha de jornada.")

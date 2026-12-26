---
titulo: Khipu - VR Code Arena, FIAP
subtitulo: Portal narrativo para Guaraci, uma cidade fictícia no fundo do mar, com idioma próprio, rádio comunal e o assistente ChasquiBOT.
tipo: Desafio
selo: 1º Lugar
destaque: true
formato: Portal Institucional
contexto: FIAP · VR Code Arena (NEXT 2026)
papel: "UX/UI Design e Desenvolvimento Front-end, incluindo o ChasquiBOT"
ano: 2026
skills: [HTML5/CSS3, JavaScript, WCAG]
site: https://khipu-ctrl-people.vercel.app/
codigo: https://github.com/mewmewdevart/AtlantidaFIAPChallenge
ferramentas:
  Interface:
    - html5: HTML semântico, com a versão em Atlante em cada tag
    - css3: Tokens em variáveis, Flexbox e Grid
    - javascript: Mapa, ChasquiBOT, rádio e troca de idioma, sem frameworks
  Qualidade:
    - nodejs: Quatro conferências automáticas de conteúdo
capa: Miniatura do Portal Institucional Khipu - Guaraci, VR Code Arena
---

## Sobre

Khipu é o portal de Guaraci, uma cidade fictícia que foi parar no fundo do mar. O nome vem dos khipus, os cordões com nós que os povos andinos usavam para guardar informação, e o slogan resume a ideia: "os laços que conectam Guaraci".

Fizemos o projeto no grupo Ctrl + People, formado por Ingrid Silva de Lima, Larissa Cristina Benedito (eu) e Mayla Mayumi Motobe, para o desafio VR Code Arena do NEXT FIAP 2026. A proposta era um portal que mantivesse conectada uma cidade inteira espalhada entre cúpulas, túneis e módulos pressurizados. A gente levou isso a sério: o site tem a história da cidade, um mapa, indicadores que mostram o que está em risco, seis habitantes com personalidade própria, um mural de recados, um formulário de contato, uma rádio comunal e um mensageiro, o ChasquiBOT, que descobre quem pode te ajudar.

No time, fiquei com o UX/UI Design e o desenvolvimento front-end, incluindo o ChasquiBOT, da lógica de pontuação das palavras-chave até o painel de conversa.

E tudo isso em dois idiomas: português e Atlante, um dialeto que inventamos para a cidade.

## Problema

Como fazer um portal institucional que não pareça um portal institucional?

Um site "de prefeitura" costuma ser uma lista de avisos que ninguém lê. A gente queria que o visitante sentisse que Guaraci existe: que tem gente trabalhando, coisas quebrando, recados chegando. E, ao mesmo tempo, que continuasse sendo útil, com informação clara sobre onde fica cada lugar, quem resolve cada problema e como pedir ajuda.

## Decisões

### Um idioma inventado como parte da experiência

Trocar o português por "inglês" seria o óbvio, mas não diria nada sobre a cidade.

Criamos o Atlante, com gramática emprestada do quéchua e vocabulário que muda conforme o ofício de cada habitante: quem cuida do fogo fala com palavras do mapudungun, a guardiã da memória usa náuatle, a voz do rádio usa guarani. Tudo ficou documentado num glossário, com regras de plural, tempo verbal e a origem de cada palavra, para o time traduzir sem se contradizer. O seletor no menu Ajustes troca a página inteira, até os rótulos de acessibilidade, e a página avisa o idioma ao navegador com uma tag própria.

![O pulso da cidade em Atlante: título Llaqtayolotl e os indicadores Wayra, Newen e Tepantli com estados Allin e Manchay](atlante.webp "Em Atlante, até o menu e os estados dos indicadores mudam: Wayra é o oxigênio, Tepantli são as paredes.")

### Um mensageiro que entende o problema, não o comando

Num portal com seis responsáveis diferentes, a pergunta mais comum é "com quem eu falo?".

- Uma página de FAQ com a lista de contatos

O ChasquiBOT recebe a missão escrita do jeito que a pessoa fala e aponta quem pode ajudar. Ele funciona por pontuação de palavras-chave: cada habitante tem palavras fortes e fracas, em português e em Atlante, e o ChasquiBOT mostra quais palavras reconheceu e os primeiros passos para resolver. Não depende de servidor nem de IA externa, então responde na hora.

![Painel do ChasquiBOT respondendo à missão a parede da minha cúpula está rangendo com o card do Beto, Soldador das Paredes, e três passos para começar](chasqui.webp "\"A parede da minha cúpula está rangendo\": o ChasquiBOT reconhece parede, rangendo e cúpula e chama o Beto.")

### Uma cidade que parece viva

Texto institucional estático não passa a sensação de que tem alguém do outro lado.

O "pulso da cidade" mostra oxigênio, energia, paredes, água, ânimo e comunicação, cada um com valor, tendência e estado (estável, atenção ou risco), e uma nota curta explicando o que está acontecendo e quem já está cuidando. O mural tem recados assinados pelos habitantes, com contagem regressiva até expirar, e a rádio comunal fica sempre à mão no canto da tela.

![Painel Recursos vitais com seis indicadores: oxigênio 93% estável, energia 84% estável, paredes 57% em risco, água 71% em atenção, ânimo 76% subindo e comunicação 42% em risco](pulso.webp "Quando um número entra em risco, a nota diz o porquê e quem já foi resolver.")

### Um mapa para explorar a cidade

Descrever seis lugares em parágrafos seria cansativo de ler.

Um mapa ilustrado de Guaraci vista de cima, com marcadores para cada lugar. Ao escolher um ponto, o painel ao lado mostra foto, resumo, estado e os pontos de interesse daquele lugar. Os marcadores são botões de verdade, então dá para navegar pelo mapa só com o teclado.

![Mapa da cidade com marcadores Casa das Vozes, Jardins de Alga, Coração do Sol, Estaleiro, Terraços d'Água e Anel de Fora, e o painel do Coração do Sol aberto ao lado](mapa.webp "Cada marcador abre o lugar: o Coração do Sol é o salão onde o fogo-fundo aquece a cidade inteira.")

### Conteúdo conferido por scripts

Com dois idiomas, um mapa, seis habitantes e um assistente, era fácil esquecer uma tradução ou quebrar uma resposta, e o time inteiro mexia no conteúdo durante a arena.

O conteúdo das seções ficou num único arquivo de dados, com cada texto em português e o seu par em Atlante lado a lado, e um guia explica onde trocar cada coisa sem tocar em CSS ou JavaScript. Quatro scripts em Node.js conferem se todo texto tem versão em Atlante, se sobrou português nas traduções, se o menu e o rodapé têm as mesmas chaves nos dois idiomas e se o ChasquiBOT continua acertando as frases de exemplo.

## Destaques

- Abertura animada com o sol andino e a cidade afundando, com o botão "Pular introdução" logo de cara.
- Início em forma de livro aberto, com o ano, a hora abissal e o oxigênio da cidade.
- Seis habitantes com retrato, ofício, habilidades e uma frase própria, em cards que expandem no lugar.
- Mural da comunidade com recados por categoria e tempo para expirar.
- Formulário "Fale com o portal" com campos numerados e campos obrigatórios sinalizados.
- Rádio Comunal com player fixo e ChasquiBOT sempre disponível.
- Acessibilidade: link "Pular para o conteúdo", botão para pausar as animações, switch de idioma com `role="switch"` e rótulos ARIA traduzidos para o Atlante.
- Layout responsivo: no celular o livro vira uma tela única e o menu lateral vira um botão.
- HTML, CSS e JavaScript puros, sem frameworks, com tokens de cor e tipografia em variáveis.

## Resultados

- **1º lugar** VR Code Arena · NEXT FIAP 2026
- **2** idiomas: português e Atlante
- **6** habitantes, cada um com seu vocabulário
- **4** conferências automatizadas em Node.js

## Galeria

### Início

![Início do portal em forma de livro aberto com o título Explore Guaraci, os indicadores ano 2189, hora abissal 04:17 e oxigênio 93%, e um submarino amarelo entre baleias](inicio.webp "O início é um livro aberto, com a rádio e o ChasquiBOT sempre à mão.")

### O mundo

![Ilustração em corte da cidade submarina de Guaraci, com cúpulas, jardins, oficinas e o fogo-fundo no centro](mundo.webp "A seção O Mundo conta como a cidade chegou ao fundo do mar.")

### Habitantes

![Cards dos habitantes com o card da Kora expandido mostrando nome inteiro, onde fica, habilidades e uma frase, ao lado de Mestra Zilda e Tito](habitantes.webp "Cada habitante tem um card que expande com o que sabe fazer e uma frase própria.")

### Mural

![Mural da comunidade com recados Manutenção no Setor 4, Cabos Coaxiais, Roda de Histórias e Nova Safra de Algas, cada um com categoria e tempo para expirar](mural.webp "Recados assinados pelos habitantes, cada um com prazo para expirar.")

### Contato

![Formulário Fale com o portal com campos numerados de nome ou codinome, setor de origem, tipo de chamado, prioridade, canal de retorno e mensagem](contato.webp "O contato fala a língua da cidade: codinome, setor de origem e mensagem de transmissão.")

### No celular

![Versão para celular do início com o menu em cápsula, o título Explore Guaraci, os indicadores e os botões Explorar Guaraci e Contato](celular.webp "No celular, o livro vira uma tela única e o menu vira um botão.")

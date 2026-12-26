---
titulo: Ponto Seguro - 1º Hackathon Tech Girls
subtitulo: PWA offline de preparo familiar para desastres climáticos com foco em saúde pública, 1º lugar entre 52 projetos no 1º Hackathon Tech Girls (HostGator & Growdev).
tipo: Desafio
selo: 1º Lugar
destaque: true
formato: PWA · Saúde Pública
contexto: 1º Hackathon Tech Girls · HostGator & Growdev · Saúde Pública
papel: "Projeto solo em 6 dias: concepção, UX/UI no Figma, acessibilidade e desenvolvimento"
ano: 2026
skills: [React, TypeScript, PWA, WCAG]
site: https://mewmewdevart.online/
codigo: https://github.com/mewmewdevart/TechGirlsHackathon2026
links:
  Política de Privacidade: https://mewmewdevart.online/#/privacidade
ferramentas:
  Interface e arquitetura:
    - figma: Paleta de cores, tipografia, layout e telas
    - react: React 19 em Atomic Design com 18 telas
    - typescript: Modo strict sem any solto
    - vite: Vite 8 com build estático e chunks sob demanda
    - tailwind: Tailwind CSS v4 com tokens @theme
  Offline e qualidade:
    - pwa: Workbox, instalável em desktop, Android e iOS sem internet
    - vitest: 110 testes unitários + 5 E2E com Playwright e CI com Lighthouse
capa: Capa do Ponto Seguro com a mascote Capi e a frase "Calma, nós temos um plano"
mobile: Tela Meu plano do Ponto Seguro no celular com o tempo ao vivo e alertas do INMET
---

## Sobre

O **Ponto Seguro** é um app web instalável (PWA) criado individualmente em **6 dias** para o **1º Hackathon Tech Girls**, com o tema **Saúde Pública** e apoio da **HostGator América Latina** e da **Growdev** — onde conquistou o **1º lugar entre 52 projetos** (além de prêmio em dinheiro e bolsa de 100% no curso de Programação com IA da Growdev).

A ideia nasceu de uma experiência pessoal: acompanhando notícias sobre o El Niño e recomendações da Defesa Civil para kits de emergência, passei horas pesquisando em sites diferentes o que deveria ter em casa e montando meu próprio kit. Dali veio a pergunta que guiou o projeto: *se levei tantas horas para organizar tudo, quantas pessoas passam pela mesma dificuldade — e como levar isso a quem está sem internet?*

Com 3 perguntas numa tela só, sem cadastro e sem senha, o app monta um plano personalizado com mochila de emergência calculada para quem mora na casa (idosos, crianças, bebês, gestantes, pessoas com deficiência, medicamentos contínuos e pets), 12 guias de antes, durante e depois, alertas oficiais do INMET, previsão de 8 dias, qualidade do ar e a tela **Quando procurar a UBS**. No **Modo Agente de Saúde (ACS)**, o agente comunitário monta a ficha da família na visita, pronta para imprimir e compartilhar via **QR Code** (por WhatsApp, e-mail e outros meios), sem pedir nome nem telefone.

## Problema

Enchentes, ondas de calor, frio intenso e fumaça matam e adoecem todo ano no Brasil, atingindo com mais força pessoas idosas, crianças e quem tem menos acesso à informação ou à internet.

Nas enchentes do Rio Grande do Sul em 2024, além das mortes e desalojados, o Lacen confirmou 242 casos e 15 óbitos por leptospirose em pouco mais de um mês — boa parte evitável com orientação simples antes e depois do evento. O desafio era construir uma ferramenta de emergência que funcionasse **sem internet**, em celulares simples, com **linguagem clara**, sem barreiras de login e com **privacidade real**.

## Decisões

### Offline primeiro, sem cadastro e com privacidade real

Toda tela de login é uma pessoa a menos usando o app, e numa enchente a luz e o sinal de internet caem primeiro.

- Criar conta com banco de dados em nuvem para sincronizar o plano
- Integrar um chatbot com IA generativa para responder dúvidas de emergência

Tudo fica salvo no próprio aparelho (`localStorage` + cache Workbox), sem backend nem login. A posição da casa é arredondada para cerca de 1 km antes de consultar o Open-Meteo, os alertas do INMET são filtrados localmente pela cidade e o plano pode ser levado a outro aparelho por arquivo de cópia ou QR Code via hash (que nunca é enviado ao servidor).

![Tela Meu plano do Ponto Seguro com previsão de 8 dias, alertas oficiais do INMET e missão da semana](meu-plano.png)

### Atenção primária do SUS: Modo Agente de Saúde e Quando procurar a UBS

Um app de desastres não termina quando a água baixa: é no pós-evento que surgem leptospirose, diarreia, desidratação, crises respiratórias e demandas de saúde mental.

O **Modo Agente de Saúde** gera uma ficha imprimível com prioridade na visita e QR Code offline para a família, enquanto a tela **Quando procurar a UBS** organiza 8 situações de saúde separando claramente o que fazer em casa, quando procurar a UBS e quando ir à UPA ou ligar 192.

![Ficha da família no Modo Agente de Saúde com prioridade na visita e QR Code offline](modo-agente-saude.png)

### Linguagem simples, acessibilidade 100 e ajuda fora de casa

Em situação de estresse, texto denso e termos técnicos atrapalham. Além disso, a chuva forte muitas vezes pega a pessoa na rua, no carro ou no transporte público.

Fonte **Atkinson Hyperlegible Next** embutida para uso offline, botão **Ouvir** (Web Speech API), **Ajustes de leitura** a um toque (texto até 150%, alto contraste, espaço entre linhas e redução de animações), áreas de toque de no mínimo 44 px e a tela **Estou fora de casa** com 16 combinações de lugar e situação mais GPS offline.

![Tela Estou fora de casa com passos para quem está no carro com a água subindo e posição por GPS](fora-de-casa.png)

## Destaques

- Plano familiar em 3 perguntas com **Mochila de emergência** calculada automaticamente para cada perfil da casa e pronta para impressão.
- **12 guias** de antes, durante e depois baseados nas orientações da Defesa Civil e do Ministério da Saúde, com links oficiais para **25 das 27** Defesas Civis estaduais.
- **Alertas oficiais do INMET** combinados a avisos da previsão claramente diferenciados ("Previsão do app · não é alerta oficial") e sem duplicidade.
- **Modo Agente de Saúde (ACS)** com geração de QR Code 100% offline e tela **Quando procurar a UBS** para 8 situações pós-desastre.
- Pipeline completo no GitHub Actions com ESLint, **110 testes unitários** (Vitest), **5 testes E2E** (Playwright, incluindo modo avião e falha de chunk) e auditoria automática com **Lighthouse**.

## Resultados

- **1º lugar** entre 52 projetos (desenvolvido solo em 6 dias)
- **100** no Lighthouse desktop (Desempenho, Acessibilidade, Boas práticas e SEO)
- **110** testes unitários + 5 testes E2E no Playwright
- **18** telas em Atomic Design funcionando offline

## Reflexão

Num app de emergência, cada palavra e cada toque a mais pesam. Saber o que deixar de fora — como login obrigatório, traduções automáticas sem revisão nativa em orientações de saúde ou um chatbot que falharia offline — foi tão importante quanto o que entrou no produto.

Medir o build real com Lighthouse e rodar o roteiro completo da demonstração sem internet no Playwright mostrou na prática o valor da engenharia de qualidade: um problema de contraste no rodapé e um bundle inicial grande demais foram descobertos e resolvidos antes da entrega.

## Galeria

### Meu plano e alertas do INMET
![Tela Meu plano do Ponto Seguro com o tempo ao vivo, previsão de 8 dias, alertas oficiais do INMET e missão da semana](meu-plano.png)

### Quando procurar a UBS
![Tela Quando procurar a UBS separando o que fazer em casa, quando procurar a UBS e quando ir à UPA ou ligar 192](quando-procurar-ubs.png)

### Modo Agente de Saúde (ACS)
![Ficha da família montada pelo agente comunitário de saúde com prioridade alta na visita e QR Code offline](modo-agente-saude.png)

### Emergência
![Tela Emergência com os números 192, 193, 199 e 190 em cartões grandes e atalhos rápidos](emergencia.png)

### Estou fora de casa
![Tela Estou fora de casa com passos imediatos e posição por GPS sem internet](fora-de-casa.png)

### Ajustes de leitura
![Página Ajustes de leitura com tamanho do texto, alto contraste, destacar links, reduzir animações e espaço entre linhas](ajustes-de-leitura.png)

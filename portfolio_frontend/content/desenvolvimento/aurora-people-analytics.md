---
titulo: Aurora - Enterprise Challenge, FIAP
subtitulo: Landing page B2B de People Analytics com simulador de ROI do turnover, assistente IRIS e um portal de privacidade com os direitos da LGPD.
tipo: Desafio
selo: 1º Lugar
destaque: true
ordem: 3
formato: Landing Page
contexto: FIAP × Aurora × Google · Enterprise Challenge (People First Cup)
papel: "UX/UI Design e Desenvolvimento Front-end, incluindo o chatbot IRIS"
ano: 2026
skills: [HTML5/CSS3, JavaScript, VLibras]
site: https://aurora-ctrl-people-2026.vercel.app/
codigo: https://github.com/mewmewdevart/AuroraFIAPChallenge
ferramentas:
  Interface:
    - html5: HTML semântico, com links de atalho e ARIA
    - css3: CSS puro com variáveis, Flexbox e Grid
    - javascript: Simulador, carrosséis, formulário em etapas e a IRIS, sem frameworks
  Assistente IRIS:
    - nodejs: Servidor local e função serverless na Vercel
    - express: API do chat com limites e cabeçalhos de segurança
    - gemini: Respostas da IRIS pelo SDK oficial do Google
capa: Miniatura da Landing Page do projeto Aurora - People Analytics, FIAP
---

## Sobre

Aurora é uma plataforma de People Analytics e gestão de performance: ela cruza dados de desempenho, cultura e engajamento para que RH e lideranças tomem decisões sobre pessoas com base em dados, e não em achismo.

Criamos a landing page dela no grupo Ctrl + People, formado por Ingrid Silva de Lima, Larissa Cristina Benedito (eu) e Mayla Mayumi Motobe, para o Enterprise Challenge (People First Cup), uma parceria da FIAP com a Aurora e o Google. O projeto passou por três etapas, do protótipo à entrega final, e a página conta a proposta no formato problema, agitação e solução: primeiro os cenários que a empresa reconhece, depois quanto isso custa, e só então o que muda com a Aurora.

No time, fiquei com o UX/UI Design e o desenvolvimento front-end, incluindo o chatbot IRIS, da conversa na tela até a integração com o Gemini.

## Problema

O público eram lideranças de RH, CEOs e gestores de empresas com pelo menos 50 pessoas, gente que decide rápido e desconfia de promessa vaga.

Os dados de pessoas costumam estar espalhados em planilhas soltas, as avaliações viram aposta e o turnover só aparece quando alguém importante já pediu para sair. A página precisava mostrar, em poucos segundos, que esse problema tem custo, que a Aurora resolve, e convencer a pessoa a agendar uma demonstração.

## Decisões

### Tornar o impacto mensurável

"Reduz o turnover" é uma promessa que qualquer produto pode fazer.

Um simulador de ROI interativo: a pessoa informa o número de colaboradores, o salário médio e o turnover anual, e vê na hora quanto os desligamentos custam por ano, divididos em recrutamento, onboarding e produtividade perdida, quanto a empresa economizaria com a Aurora e quantas pessoas poderiam ser retidas. O gráfico de barras é um SVG que se redesenha a cada ajuste, e as fórmulas ficam abertas na tela.

![Simulador de ROI com os campos de salário médio e turnover anual de 18%, gráfico comparando R$ 1.134.000 de custo hoje com R$ 850.500 com a Aurora, e o aviso de que 7 colaboradores poderiam ser retidos por ano](roi.webp "As contas ficam abertas: o custo aparece dividido e o gráfico muda a cada ajuste.")

### Uma assistente com IA, sem custo nem risco no deploy

A IRIS usa a API do Google Gemini, mas o projeto é acadêmico e público: deixar a IA ligada em produção geraria custo e exigiria cuidar de credenciais expostas.

- Remover a IA e deixar só respostas fixas

O backend da IRIS está completo no código, com um servidor Express para rodar localmente e uma função serverless pronta para a Vercel. Ele tem limite de tamanho de mensagem, controle de requisições, proteção contra injeção de prompt e cabeçalhos de segurança. No site publicado, a IRIS roda em modo de demonstração, com respostas preparadas e atalhos de perguntas frequentes, e a conversa continua funcionando mesmo sem o servidor.

![Painel da assistente IRIS aberto sobre o início da página, explicando o que é a Aurora, com atalhos para O que é a Aurora, Projeto FIAP, Redução de Turnover, Simulador de ROI e Agendar Demo](iris.webp "A IRIS no modo de demonstração: respostas preparadas e atalhos para as dúvidas mais comuns.")

### Privacidade como parte do produto

Uma plataforma que lida com dados de pessoas precisa mostrar como trata esses dados, e não esconder isso num rodapé.

Uma página própria de políticas, com busca em tempo real, índice e seções de privacidade, termos de uso, cookies e uso ético de IA. O portal de direitos do titular tem um formulário baseado no artigo 18 da LGPD, que gera um número de protocolo para acompanhar o pedido, e o banner de cookies deixa claro que o site é um projeto acadêmico com dados e marcas ilustrativos.

![Página de políticas da Aurora com o selo de conformidade com a LGPD, campo de busca nos termos e atalhos para Política de Privacidade, Termos de Uso, Portal LGPD, Política de Cookies e IA Ética e Segurança](politicas.webp "Privacidade, termos, direitos do titular, cookies e IA ética numa página só, com busca.")

### Mostrar o produto, não só prometer

Uma landing page de software sem o software aparecendo pede um ato de fé de quem visita.

O início traz um mockup da plataforma que passa por oito telas, como painel do colaborador, metas, plano de ação e gestão de 1:1, para a pessoa entender o que vai usar antes de agendar qualquer conversa.

![Mockup da plataforma Aurora mostrando a tela de Gestão de 1:1 com cards de reuniões agendadas e concluídas, e abaixo a faixa de empresas que já confiam na Aurora](produto.webp "O mockup passa pelas telas da plataforma, aqui a gestão de reuniões 1:1.")

### Performance e descoberta

Uma página bonita que demora a carregar ou que ninguém encontra não converte.

A imagem principal passou de 834 KB para 50 KB, 94% mais leve, o que melhora o LCP. A página também tem dados estruturados JSON-LD (organização, site, aplicação, vídeo e FAQ) para buscadores e assistentes de IA entenderem o produto.

## Destaques

- Narrativa em problema, agitação e solução, com cards de cenários e um checklist "Sua empresa se reconhece aqui?".
- Formulário de demonstração em duas etapas, com campos obrigatórios sinalizados.
- Depoimentos em vídeo com legendas em WebVTT. Como é um projeto acadêmico, as pessoas são fictícias e o site avisa que dados e marcas são ilustrativos.
- FAQ em acordeões, newsletter e banner de cookies.
- Acessibilidade: seis links de atalho para as seções principais, navegação completa por teclado, foco visível, armadilha de foco em menus e modais, `aria-live`, respeito ao `prefers-reduced-motion` e o widget VLibras para Libras.
- HTML, CSS e JavaScript puros, sem frameworks nem bibliotecas de CSS.
- Responsivo: no celular o menu vira um botão e o mockup se ajusta à largura da tela.

## Resultados

- **1º lugar** Enterprise Challenge · People First Cup
- **-94%** no peso da imagem principal (LCP)
- **AAA** WCAG 2.1
- **3** sprints até a entrega final

## Galeria

### Início

![Início da Aurora com o título Transforme dados de pessoas em resultados para a sua empresa, o botão Agendar Demonstração e o mockup do painel da plataforma](inicio.webp "O início vai direto ao ponto, com o produto aparecendo logo abaixo.")

### O que muda na prática

![Seção O que muda na prática quando sua empresa usa a Aurora, com a lista de benefícios, um depoimento em carrossel e o checklist Sua empresa se reconhece aqui](transformacao.webp "Benefícios, depoimentos e um checklist para a pessoa se reconhecer no problema.")

### Indicadores

![Cards de indicadores da Aurora: 25% de redução média de turnover, 40h por mês recuperadas para o RH, 15% mais engajamento e 3x mais retenção](indicadores.webp "Os números da proposta de valor, que no projeto acadêmico são ilustrativos.")

### Agendar demonstração

![Formulário Agendar demonstração gratuita em duas etapas, Seus Dados e Data e Horário, com campos de nome, e-mail, empresa, cargo e número de colaboradores](contato.webp "Formulário em duas etapas para não assustar logo de cara.")

### No celular

![Versão para celular do início da Aurora com o menu em botão, o título e o mockup do painel ajustado à largura da tela](celular.webp "No celular, o menu vira um botão e o mockup acompanha a largura da tela.")

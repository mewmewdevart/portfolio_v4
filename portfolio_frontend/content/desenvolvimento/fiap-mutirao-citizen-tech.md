---
titulo: Mutirão Web - Citizen Tech, FIAP
subtitulo: Plataforma web colaborativa de cuidado compartilhado, 1º lugar na Global Solution 2026 da FIAP (Citizen Tech), criada para conectar familiares e cuidadores, organizar turnos, registrar medicamentos e facilitar a continuidade do cuidado.
tipo: Desafio
selo: 1º Lugar
destaque: true
ordem: 6
formato: Landing Page & Dashboard
contexto: FIAP · Global Solution 2026 · Citizen Tech
papel: UX/UI Design & Desenvolvedora FrontEnd (e do Chatbot)
ano: 2026
skills: [HTML5/CSS3, JavaScript, Node.js, WCAG 2.2]
site: https://mutirao-ctrlpeople-citizen-tech-26.vercel.app/
codigo: https://github.com/mewmewdevart/CitizenTechFIAPChallenge
links:
  Demonstração do PontoBOT: https://mutirao-pontobot-frontend.vercel.app/
  PontoBOT no GitHub: https://github.com/mewmewdevart/PontoBOT
ferramentas:
  Plataforma web, prototipação e brainstorming: [figma, html5, css3, javascript]
  Chatbot PontoBOT e testes automatizados: [webcomponents, nodejs, express, gemini]
capa: Logo do Mutirão, com o símbolo colorido e o nome em branco sobre fundo roxo escuro
---

## Sobre

Nem todo problema que pode ser resolvido com tecnologia começa com uma ideia de aplicativo. Às vezes, começa com uma situação cotidiana que, quando observada de perto, revela uma série de atritos acumulados. Foi a partir dessa perspectiva que desenvolvemos o Mutirão: uma plataforma web colaborativa pensada para conectar familiares e cuidadores, organizar turnos, registrar medicamentos e facilitar a continuidade do cuidado.

Desenvolvido pelo grupo Ctrl + People, formado por Ingrid Silva de Lima, Larissa Cristina Benedito (eu) e Mayla Mayumi Motobe, para a Global Solution 2026 da FIAP (desafio Citizen Tech), o projeto conquistou o 1º lugar e se relaciona aos ODS 3 (Saúde e Bem-Estar), ODS 5 (Igualdade de Gênero, meta 5.4) e ODS 10 (Redução das Desigualdades). Minha participação envolveu a prototipação de interfaces no Figma e o desenvolvimento front-end (e o chatbot), com atenção especial à arquitetura das informações, acessibilidade, testes automatizados e documentação.

## Problema

O problema não era a falta de ferramentas, mas a falta de continuidade entre elas. Ele aparece quando uma pessoa assume a responsabilidade e não encontra tudo o que precisa saber.

Quando várias pessoas participam do cuidado de alguém, horários combinados em conversas, medicamentos anotados em papéis, receitas guardadas em diferentes lugares e orientações passadas informalmente na troca de turnos acabam se perdendo.

Por isso, o desafio não era apenas criar uma agenda ou um painel, mas construir um espaço compartilhado em que cada funcionalidade fizesse sentido dentro de um fluxo maior, sem funcionar como uma tela isolada.

## Decisões

### Da prototipação à implementação: núcleo de estado compartilhado

Não fazia sentido ter uma Agenda visualmente organizada se assumir um turno não atualizasse o restante da plataforma. Registrar um medicamento também precisava refletir no histórico e nas informações de quem assume o próximo turno.

Núcleo de estado compartilhado em JavaScript nativo (ES Modules) que dispara o evento personalizado mutirao:cuidado-atualizado. Assim, uma ação repercute no Início, Agenda, Medicamentos e Ficha sem duplicar estado, mantendo fichas isoladas para cada pessoa acompanhada.

![Painel Início refletindo em tempo real alertas de cobertura, estoque baixo de medicamentos, próximo compromisso e recado de quem cuidou antes.](home.webp)

### Quando uma escala precisa representar mais do que horários

Na rotina real, um horário sem responsável pode ser um período livre por escolha, parte de uma rotina recorrente ou uma lacuna real de cobertura que precisa ser resolvida. Tratar tudo igual geraria interpretações equivocadas.

Lógica de escala que diferencia acompanhamento integral, rotinas recorrentes, exceções por data, turnos pontuais e pedidos de cobertura, com proteção contra conflitos de horário, cancelamentos futuros que preservam registros anteriores e exportação .ics.

![Agenda diferenciando visualmente dias completos, parciais e lacunas descobertas, com tarefas do dia e exportação em .ics.](agenda.webp)

### Acessibilidade como parte da arquitetura

Acessibilidade não deveria ser uma etapa final. Familiares e cuidadores podem ter diferentes necessidades de leitura e navegação, e não bastava oferecer um ajuste de contraste em uma página e deixar esse recurso de fora das demais.

Referências da WCAG 2.2 e da ABNT NBR 17225:2025 aplicadas em todas as 14 páginas com CSS modular e sistema de design (tokens CSS, componentes reutilizáveis e regras compartilhadas). São três configurações visuais (Neutro, mais discreto; Acolhedor, mais caloroso; e Alto Contraste, com contraste reforçado), fonte de 80% a 140%, espaçamento entre linhas, destaque de links, redução de animações, navegação por teclado, indicadores de foco, skip links e VLibras.

![Painel de Ajustes de leitura aplicado de forma consistente sobre as 14 páginas, aqui exibido no tema Acolhedor junto ao botão do VLibras.](/images/projects/fiap-mutirao-design-system/hover.webp)

### Privacidade também faz parte da experiência

A ficha reúne documentos, dados de saúde, alergias e registros de cuidado. Mesmo usando dados fictícios (mockados) em um ambiente de demonstração, privacidade e experiência do usuário estão conectadas: não basta oferecer um compartilhamento, é preciso dar controle sobre o que será exposto.

- Armazenar todas as informações no localStorage, mantendo os registros disponíveis após fechar e reabrir o navegador

Dados da rotina de cuidado mantidos em sessionStorage (vinculados à sessão da aba e descartados ao encerrá-la), mascaramento opcional de documentos, fichas isoladas por pessoa e compartilhamento seletivo de resumos. Apenas preferências visuais e ajustes de leitura permanecem no localStorage.

![Ficha isolada por pessoa acompanhada com alerta crítico de alergia, histórico do diário de passagem, impressão e compartilhamento.](ficha.webp)

### PontoBOT: um assistente que também precisa saber lidar com falhas

O PontoBOT nasceu para ajudar familiares e cuidadores a navegar pela plataforma e evoluiu para um projeto independente com repositório próprio. Integrar IA, porém, não podia significar depender dela para tudo funcionar.

Web Component com Shadow DOM no front-end (encapsulando estrutura e estilos sem interferir nas páginas) conectado a um back-end em Node.js, Express e Google Gemini. Conta com comunicação acolhedora, respostas curtas, base restrita ao contexto do Mutirão, validação de origem, rate limit, limite de histórico e FAQ local que assume automaticamente quando a API falha ou atinge seus limites.

![PontoBOT como Web Component independente em Shadow DOM, com sugestões rápidas, aviso de privacidade e contingência local em caso de falha da API.](pontobot.webp)

## Destaques

- 14 páginas integradas entre landing page de apresentação, painel de cuidado compartilhado e páginas de apoio.
- Agenda de turnos com regras de cobertura, prevenção de conflitos e exportação de eventos para calendário no formato .ics.
- Porta-remédios com registro de doses, controle de estoque baixo, alertas de alergia e diário de passagem de turno.
- Ficha da pessoa acompanhada isolada por perfil, com impressão formatada, compartilhamento seletivo e mascaramento opcional de documentos.
- Busca territorial de direitos e serviços públicos (UBS, CRAS e Farmácia Popular) integrada às APIs do IBGE e ViaCEP.
- 33 testes automatizados com o test runner nativo do Node.js (26 no Mutirão e 7 no PontoBOT), protegendo áreas sensíveis como Agenda, estado compartilhado e fluxos do chatbot contra regressões.
- Projeto alinhado aos ODS 3 (Saúde e Bem-Estar), 5 (Igualdade de Gênero, meta 5.4) e 10 (Redução das Desigualdades).

## Resultados

- **1º lugar** Global Solution 2026 · FIAP
- **14** páginas integradas
- **33** testes automatizados (26 + 7)
- **3** temas, incluindo alto contraste

## Reflexão

O Mutirão me fez olhar para o desenvolvimento front-end de maneira ainda mais integrada. Desenvolver uma interface significa entender o que acontece fora da tela: compreender o contexto de uso, antecipar situações, definir comportamentos e garantir que o que aparece na interface reflita com precisão as regras de negócio por trás dela.

Também foi uma oportunidade prática de aprofundar conhecimentos em JavaScript nativo, organização modular, gerenciamento de estado compartilhado, integração com APIs externas, componentes reutilizáveis com Shadow DOM e testes automatizados.

Principalmente, reforçou algo que considero importante na área de tecnologia: uma solução não se torna relevante pela quantidade de funcionalidades que oferece, mas pela maneira como responde a uma necessidade real. Por trás de cada decisão técnica, existe alguém que precisa que a informação certa esteja disponível na hora certa, para que o cuidado possa continuar.

## Galeria

![Miniatura da Landing Page e Dashboard do projeto Mutirão - Citizen Tech, FIAP](landing.webp)

### Porta-remédios e controle de estoque

![Marcação de doses por horário, alerta de alergia vindo da Ficha, controle de estoque baixo e toast com opção de desfazer.](medicamentos.webp)

### Busca territorial de direitos e serviços

![Questionário orientativo de benefícios e busca de serviços públicos próximos (UBS, CRAS e Farmácia Popular) via IBGE e ViaCEP.](direitos.webp)

### Compartilhamento seletivo da ficha

![Seleção granular dos dados da ficha para gerar um resumo pronto para médicos ou familiares via WhatsApp, e-mail ou cópia.](compartilhar.webp)

### Responsividade para uso em campo

![Layout adaptado para tablet e celular, facilitando consultas rápidas durante a rotina de acompanhamento.](tablet.webp)

# Conteúdo dos projetos

Cada projeto do portfólio é **um arquivo `.md`** nesta pasta, mais **uma pasta de imagens**. Não precisa mexer em JSON nem em código.

## Passo a passo

1. Copie [`_modelo.md`](./_modelo.md) para a pasta da seção e renomeie, por exemplo `design/meu-projeto.md`.
2. Crie a pasta `public/images/projects/meu-projeto/` e coloque nela a `capa.webp`.
3. Escreva. Com `npm run dev` aberto, o site recarrega sozinho.

## Onde colocar o arquivo

| Pasta              | Seção no site   |
| ------------------ | --------------- |
| `desenvolvimento/` | Desenvolvimento |
| `design/`          | Design          |
| `oss/`             | OSS             |
| `blog/`            | Blog (pausada)  |

- O **nome do arquivo vira a URL**: `design/fiap-mutirao-design-system.md` abre em `/projetos/fiap-mutirao-design-system`.
- **Padrão de URL (SEO/AEO):** use `<origem>-<nome>-<contexto>` em `kebab-case`, sem acentos ou palavras redundantes (ex.: `fiap-mutirao-citizen-tech`, `fiap-aurora-people-analytics`, `42sp-csstober-css-art`, `clarke-energia-institucional`). Isso associa entidade/instituição + projeto + contexto logo na URL para buscadores e mecanismos de resposta (AEO).
- Arquivos que começam com `_` são ignorados.
- Para esconder um projeto sem apagar, coloque `rascunho: true` no topo.
- Cada seção mostra no máximo 6 projetos. Quem tem `ordem` aparece primeiro, do menor para o maior. Os outros vêm depois, por `tipo` (Trabalho → Desafio → Comunidade → Estudo), depois `destaque: true`, depois o nome do arquivo.

## Imagens

Ficam em `public/images/projects/<nome-do-arquivo>/`:

| Arquivo        | Uso                                             |
| -------------- | ----------------------------------------------- |
| `capa.webp`    | Card e topo da página (obrigatória)             |
| `tablet.webp`  | Mockup de tablet no topo da página (opcional)   |
| `mobile.webp`  | Mockup de celular no topo da página (opcional)  |
| qualquer outra | Use no texto pelo nome: `![...](agenda.webp)`   |

`capa-480w.webp` e `capa-800w.webp` (versões menores) são usadas automaticamente se existirem.
Para usar uma imagem de outro projeto, escreva o caminho completo: `![...](/images/projects/outro-projeto/tela.webp)`.

## Topo do arquivo

| Campo                         | Exemplo                                                  |
| ----------------------------- | -------------------------------------------------------- |
| `titulo` (obrigatório)        | `Mutirão Web - Citizen Tech, FIAP`                       |
| `subtitulo` (obrigatório)     | Frase do card e da descrição para buscadores             |
| `tipo` (obrigatório)          | `Trabalho`, `Desafio`, `Comunidade` ou `Estudo`          |
| `skills`                      | `[React, TypeScript]`                                    |
| `capa`                        | Texto alternativo da capa, para leitores de tela         |
| `formato`, `contexto`, `papel`, `ano` | Aparecem na ficha do projeto                     |
| `selo`                        | Selo de prêmio no card, ex.: `1º Lugar`                  |
| `destaque`                    | `true` para subir na ordem                               |
| `ordem`                       | Posição fixa na seção (1, 2, 3…), vale mais que o `tipo` |
| `site`, `codigo`              | Link do projeto no ar e do repositório                   |
| `links`                       | Links extras, um por linha (veja abaixo)                 |
| `ferramentas`                 | Ícones de ferramentas por grupo (veja abaixo)            |
| `categoria`                   | Só em `desenvolvimento/`: `sistemas` (padrão `web`)      |
| `relacionados`                | Opcional (veja abaixo)                                   |

```yaml
links:
  Demonstração do PontoBOT: https://mutirao-pontobot-frontend.vercel.app/
  PontoBOT no GitHub: https://github.com/mewmewdevart/PontoBOT   # links do GitHub viram "código"
ferramentas:
  Plataforma web: [figma, html5, css3, javascript]
  Chatbot: [webcomponents, nodejs, express, gemini]
```

Ícones disponíveis: `figma`, `html5`, `css3`, `javascript`, `webcomponents`, `nodejs`, `express`, `gemini`.
Para escrever um detalhe embaixo de uma ferramenta, use `Chatbot: [{ nodejs: Back-end e testes }, express]`.

**Relacionados:** projetos de seções diferentes com o mesmo prefixo `<origem>-<nome>` no nome do arquivo se ligam sozinhos
(`fiap-mutirao-citizen-tech` ↔ `fiap-mutirao-design-system`). Para escolher à mão: `relacionados: [outro-projeto]`; para desligar: `relacionados: []`.

## Corpo do arquivo

Use estes títulos `##` (com ou sem acento). Todos são opcionais; a página só mostra o que existir.

| Título          | Como escrever                                                       |
| --------------- | ------------------------------------------------------------------- |
| `## Sobre`      | Parágrafos. Texto antes do primeiro `##` também entra aqui          |
| `## Problema`   | Parágrafos (o primeiro aparece em destaque)                         |
| `## Decisões`   | Um `### Título` por decisão (veja abaixo)                           |
| `## Destaques`  | Lista com `-`                                                       |
| `## Resultados` | `- **300+** projetos inscritos` (número em negrito, depois o rótulo) |
| `## Reflexão`   | Parágrafos                                                          |
| `## Galeria`    | `![O que a imagem mostra](tela.webp)`, com `### Título` opcional acima |

Uma decisão:

```md
### Nome da decisão

O que estava em jogo.

- Alternativa considerada (opcional)

O que foi decidido. O último parágrafo é sempre a escolha.

![O que a imagem mostra](tela.webp)
```

Nas imagens, o texto entre `[ ]` é a legenda e também o texto alternativo. Se quiser uma legenda diferente,
escreva-a entre aspas depois do arquivo: `![texto alternativo](tela.webp "legenda")`.

Dentro dos textos você pode usar **negrito**, *itálico*, `código` e [links](https://exemplo.com).

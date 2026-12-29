/**
 * Lê os projetos escritos em Markdown dentro de `content/` e devolve os dados
 * que o site usa. A pasta onde o arquivo está define a seção do site:
 *
 *   content/desenvolvimento/*.md → seção "Desenvolvimento" (categoria web, ou `categoria: sistemas`)
 *   content/design/*.md          → seção "Design"
 *   content/oss/*.md             → seção "OSS"
 *   content/blog/*.md            → seção "Blog"
 *
 * O topo do arquivo (frontmatter YAML entre `---`) guarda os dados do card;
 * o corpo em Markdown é dividido pelas seções `## Sobre`, `## Problema`,
 * `## Decisões`, `## Destaques`, `## Resultados`, `## Reflexão` e `## Galeria`.
 * Veja content/README.md para o formato completo.
 *
 * Roda em Node (dentro do Vite), então nada disto vai para o bundle do navegador.
 */
import fs from 'node:fs'
import path from 'node:path'
import { parse as parseYaml } from 'yaml'
import type {
  ProjectCategory,
  ProjectDecision,
  ProjectExternalLink,
  ProjectGalleryItem,
  ProjectJsonEntry,
  ProjectKind,
  ProjectResult,
  ProjectToolGroup,
  ProjectToolIconId,
  ProjectToolItem,
  ProjectsBySection,
  ShowcaseSectionId,
} from '../src/types/index.ts'

interface FolderConfig {
  section: ShowcaseSectionId
  defaultCategory: ProjectCategory
  allowedCategories: ProjectCategory[]
}

const FOLDERS: Record<string, FolderConfig> = {
  desenvolvimento: { section: 'desenvolvimento', defaultCategory: 'web', allowedCategories: ['web', 'sistemas'] },
  design: { section: 'design', defaultCategory: 'design', allowedCategories: ['design'] },
  oss: { section: 'oss', defaultCategory: 'oss', allowedCategories: ['oss'] },
  blog: { section: 'blog', defaultCategory: 'blog', allowedCategories: ['blog'] },
}

const KINDS: ProjectKind[] = ['Trabalho', 'Desafio', 'Comunidade', 'Estudo']

type BodyField = 'descricao' | 'problema' | 'decisoes' | 'destaques' | 'resultados' | 'reflexao' | 'galeria'

/** Títulos aceitos para cada seção do corpo (comparados sem acento e em minúsculas). */
const SECTION_ALIASES: Record<BodyField, string[]> = {
  descricao: ['sobre', 'sobre o projeto', 'descricao', 'visao geral', 'resumo', 'about', 'about the project', 'overview', 'summary'],
  problema: ['problema', 'o problema', 'desafio', 'o desafio', 'problem', 'the problem', 'challenge', 'the challenge'],
  decisoes: ['decisoes', 'decisoes de design', 'decisoes tecnicas', 'decisoes de projeto', 'decisions', 'design decisions', 'technical decisions'],
  destaques: ['destaques', 'entregas', 'principais entregas', 'highlights', 'deliverables', 'key deliverables'],
  resultados: ['resultados', 'numeros', 'impacto', 'results', 'metrics', 'impact'],
  reflexao: ['reflexao', 'aprendizados', 'o que aprendi', 'reflection', 'learnings', 'what i learned'],
  galeria: ['galeria', 'telas', 'imagens', 'gallery', 'screens', 'images'],
}

/** Campos que só podem vir do frontmatter (o corpo cuida dos demais). */
const FRONTMATTER_KEYS = new Set([
  'id',
  'slug',
  'categoria',
  'tipo',
  'destaque',
  'selo',
  'formato',
  'ordem',
  'rascunho',
  'capa',
  'tablet',
  'mobile',
  'titulo',
  'subtitulo',
  'contexto',
  'papel',
  'relacionados',
  'ano',
  'skills',
  'site',
  'codigo',
  'links',
  'ferramentas',
  // Nomes do formato antigo, ainda aceitos:
  'banner',
  'bannerAlt',
  'bannerTablet',
  'bannerTabletAlt',
  'bannerMobile',
  'bannerMobileAlt',
  'linkCodigo',
  'linkProjeto',
  'linksExtras',
  // Também aceitos no frontmatter, caso prefira escrever em YAML:
  'descricao',
  'problema',
  'decisoes',
  'destaques',
  'resultados',
  'reflexao',
  'galeria',
])

export class ContentError extends Error {}

export interface LoadedProjects {
  sections: ProjectsBySection
  files: string[]
  warnings: string[]
}

function normalizeHeading(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function toSlug(value: string): string {
  return normalizeHeading(value).replace(/ /g, '-')
}

function headingToField(heading: string): BodyField | undefined {
  const key = normalizeHeading(heading)
  return (Object.keys(SECTION_ALIASES) as BodyField[]).find((field) => SECTION_ALIASES[field].includes(key))
}

// ---------------------------------------------------------------------------
// Markdown (blocos simples: títulos, parágrafos, listas e imagens)
// ---------------------------------------------------------------------------

type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; alt: string; src: string; title?: string }

const IMAGE_RE = /^!\[(.*)\]\(\s*(\S+?)(?:\s+"(.*)")?\s*\)$/
const LIST_RE = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/
const HEADING_RE = /^(#{1,6})\s+(.*?)\s*#*\s*$/

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)
  const blocks: Block[] = []
  let paragraph: string[] = []
  let list: string[] | null = null

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: 'paragraph', text: paragraph.join(' ').trim() })
      paragraph = []
    }
  }
  const flushList = () => {
    if (list) {
      blocks.push({ type: 'list', items: list })
      list = null
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    const trimmed = line.trim()

    if (trimmed === '') {
      flushParagraph()
      flushList()
      continue
    }

    const heading = HEADING_RE.exec(trimmed)
    if (heading) {
      flushParagraph()
      flushList()
      blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] })
      continue
    }

    const image = IMAGE_RE.exec(trimmed)
    if (image) {
      flushParagraph()
      flushList()
      blocks.push({ type: 'image', alt: image[1].trim(), src: image[2], title: image[3]?.trim() || undefined })
      continue
    }

    const listItem = LIST_RE.exec(line)
    if (listItem) {
      flushParagraph()
      if (!list) list = []
      list.push(listItem[1].trim())
      continue
    }

    // Linha indentada logo após um item continua o mesmo item.
    if (list && /^\s+/.test(line)) {
      list[list.length - 1] += ` ${trimmed}`
      continue
    }

    flushList()
    paragraph.push(trimmed)
  }

  flushParagraph()
  flushList()
  return blocks
}

/** Separa os blocos por título de nível `level`; o que vem antes do primeiro título fica em `intro`. */
function splitByHeading(blocks: Block[], level: number) {
  const intro: Block[] = []
  const sections: { title: string; blocks: Block[] }[] = []
  for (const block of blocks) {
    if (block.type === 'heading' && block.level === level) {
      sections.push({ title: block.text, blocks: [] })
    } else if (sections.length > 0) {
      sections[sections.length - 1].blocks.push(block)
    } else {
      intro.push(block)
    }
  }
  return { intro, sections }
}

function textItems(blocks: Block[]): string[] {
  return blocks.flatMap((block) => {
    if (block.type === 'paragraph') return [block.text]
    if (block.type === 'list') return block.items
    return []
  })
}

const LABEL_RE =
  /^(?:\*\*|__)?\s*(escolha|choice|considerado|considered|alternativas|alternativas consideradas|alternatives|contexto|context)\s*:?\s*(?:\*\*|__)?\s*:?\s*/i

function parseDecision(title: string, blocks: Block[], file: string, warnings: string[]): ProjectDecision {
  const contexto: string[] = []
  const alternativas: string[] = []
  let escolha: string | undefined
  let imagem: ProjectDecision['imagem']

  for (const block of blocks) {
    if (block.type === 'image') {
      imagem = { src: block.src, alt: block.alt, ...(block.title ? { legenda: block.title } : {}) }
    } else if (block.type === 'list') {
      alternativas.push(...block.items)
    } else if (block.type === 'paragraph') {
      const label = LABEL_RE.exec(block.text)
      const kind = label?.[1].toLowerCase()
      const rest = label ? block.text.slice(label[0].length).trim() : block.text
      if (kind === 'escolha' || kind === 'choice') escolha = rest
      else if (kind === 'contexto' || kind === 'context') contexto.push(rest)
      else if (kind?.startsWith('alternativas') || kind === 'alternatives' || kind === 'considerado' || kind === 'considered') {
        if (rest) alternativas.push(rest)
      } else contexto.push(block.text)
    }
  }

  if (!escolha) {
    // Sem "Escolha:" explícita, o último parágrafo vira a escolha.
    escolha = contexto.pop()
  }
  if (!escolha) {
    warnings.push(`${file}: a decisão "${title}" não tem texto de escolha.`)
    escolha = ''
  }

  return {
    titulo: title,
    ...(contexto.length > 0 ? { contexto: contexto.join(' ') } : {}),
    ...(alternativas.length > 0 ? { alternativas } : {}),
    escolha,
    ...(imagem ? { imagem } : {}),
  }
}

function parseResult(item: string, file: string): ProjectResult {
  const bold = /^\*\*(.+?)\*\*\s*[:—–-]?\s*(.*)$/.exec(item)
  if (bold) return { valor: bold[1].trim(), rotulo: bold[2].trim() }
  const sep = /^(.+?)\s+[—–|:]\s+(.*)$/.exec(item)
  if (sep) return { valor: sep[1].trim(), rotulo: sep[2].trim() }
  throw new ContentError(
    `${file}: resultado "${item}" precisa ter o número em negrito, por exemplo: "- **300+** projetos inscritos".`,
  )
}

function parseGallery(blocks: Block[]): ProjectGalleryItem[] {
  const items: ProjectGalleryItem[] = []
  let pendingTitle: string | undefined
  for (const block of blocks) {
    if (block.type === 'heading') pendingTitle = block.text
    else if (block.type === 'image') {
      items.push({
        src: block.src,
        ...(pendingTitle ? { titulo: pendingTitle } : {}),
        alt: block.alt,
        ...(block.title ? { legenda: block.title } : {}),
      })
      pendingTitle = undefined
    }
  }
  return items
}

function parseBody(markdown: string, file: string, warnings: string[]) {
  const blocks = parseBlocks(markdown)
  // Um "# Título" no topo é permitido e serve de título reserva.
  let h1: string | undefined
  const withoutH1 = blocks.filter((block) => {
    if (block.type === 'heading' && block.level === 1) {
      h1 ??= block.text
      return false
    }
    return true
  })

  const { intro, sections } = splitByHeading(withoutH1, 2)
  const result: Partial<Record<BodyField, unknown>> = {}
  const descricao = textItems(intro)

  for (const section of sections) {
    const field = headingToField(section.title)
    switch (field) {
      case 'descricao':
        descricao.push(...textItems(section.blocks))
        break
      case 'problema': {
        const paragraphs = textItems(section.blocks)
        if (paragraphs.length > 0) result.problema = paragraphs.length === 1 ? paragraphs[0] : paragraphs
        break
      }
      case 'destaques':
      case 'reflexao':
        result[field] = textItems(section.blocks)
        break
      case 'resultados':
        result.resultados = textItems(section.blocks).map((item) => parseResult(item, file))
        break
      case 'decisoes': {
        const { sections: decisions } = splitByHeading(section.blocks, 3)
        result.decisoes = decisions.map((d) => parseDecision(d.title, d.blocks, file, warnings))
        break
      }
      case 'galeria':
        result.galeria = parseGallery(section.blocks)
        break
      default: {
        const accepted = Object.values(SECTION_ALIASES)
          .map((aliases) => aliases[0])
          .join(', ')
        warnings.push(`${file}: seção "## ${section.title}" não é reconhecida e foi ignorada (use: ${accepted}).`)
      }
    }
  }

  if (descricao.length > 0) result.descricao = descricao
  return { fields: result, h1 }
}

// ---------------------------------------------------------------------------
// Arquivo completo
// ---------------------------------------------------------------------------

const FRONTMATTER_RE = /^(?:\uFEFF)?---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/

/** Nome exibido de cada ícone de ferramenta (o ícone é desenhado em ProjectToolIcon.tsx). */
const TOOL_NAMES: Record<ProjectToolIconId, string> = {
  html5: 'HTML5',
  css3: 'CSS3',
  javascript: 'JavaScript',
  figma: 'Figma',
  webcomponents: 'Web Components',
  nodejs: 'Node.js',
  express: 'Express',
  gemini: 'Google Gemini',
  react: 'React',
  typescript: 'TypeScript',
  vite: 'Vite',
  tailwind: 'Tailwind CSS',
  xstate: 'XState',
  vitest: 'Vitest',
  i18next: 'i18next',
  pwa: 'PWA',
  aistudio: 'Google AI Studio',
  antigravity: 'Antigravity',
}

const IMAGE_EXTENSIONS = ['webp', 'png', 'jpg', 'jpeg', 'svg', 'gif']
const CODE_HOSTS = /(^|\.)(github\.com|gitlab\.com|bitbucket\.org|codeberg\.org)$/i

interface ParsedFile {
  entry: ProjectJsonEntry
  section: ShowcaseSectionId
  ordem: number
  fileName: string
  autoRelated: boolean
}

interface FileContext {
  relative: string
  slug: string
  publicDir: string
  warnings: string[]
}

function asString(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined
  return String(value).trim()
}

/** "agenda.webp" vira "/images/projects/<slug>/agenda.webp"; caminhos com "/" ou URLs ficam como estão. */
function resolveImage(ref: string, ctx: FileContext): string {
  if (/^(https?:)?\/\//.test(ref)) return ref
  const src = ref.startsWith('/') ? ref : `/images/projects/${ctx.slug}/${ref}`
  if (!fs.existsSync(path.join(ctx.publicDir, src))) {
    ctx.warnings.push(`${ctx.relative}: imagem "${ref}" não encontrada (procurei em public${src}).`)
  }
  return src
}

/** Procura capa.webp, tablet.webp... dentro da pasta de imagens do projeto. */
function findProjectImage(baseName: string, ctx: FileContext): string | undefined {
  for (const ext of IMAGE_EXTENSIONS) {
    const src = `/images/projects/${ctx.slug}/${baseName}.${ext}`
    if (fs.existsSync(path.join(ctx.publicDir, src))) return src
  }
  return undefined
}

function parseLinks(meta: Record<string, unknown>, ctx: FileContext): ProjectExternalLink[] | undefined {
  const raw = meta.links ?? meta.linksExtras
  if (raw === undefined || raw === null) return undefined
  if (Array.isArray(raw)) return raw as ProjectExternalLink[]
  if (typeof raw !== 'object') {
    throw new ContentError(`${ctx.relative}: "links" deve ser uma lista de "Nome do link: https://...".`)
  }
  return Object.entries(raw as Record<string, unknown>).map(([label, value]) => {
    const url = asString(value) ?? ''
    let host = ''
    try {
      host = new URL(url).hostname
    } catch {
      ctx.warnings.push(`${ctx.relative}: o link "${label}" não parece uma URL válida.`)
    }
    return { label, url, tipo: CODE_HOSTS.test(host) ? 'codigo' : 'demo' }
  })
}

function parseTools(raw: unknown, ctx: FileContext): ProjectToolGroup[] | undefined {
  if (raw === undefined || raw === null) return undefined
  if (Array.isArray(raw)) return raw as ProjectToolGroup[]
  if (typeof raw !== 'object') {
    throw new ContentError(`${ctx.relative}: "ferramentas" deve ter o formato "Nome do grupo: [figma, html5]".`)
  }
  const valid = Object.keys(TOOL_NAMES).join(', ')
  const toItem = (icone: string, detalhe?: string): ProjectToolItem => {
    if (!(icone in TOOL_NAMES)) {
      throw new ContentError(`${ctx.relative}: ferramenta "${icone}" não tem ícone (disponíveis: ${valid}).`)
    }
    const id = icone as ProjectToolIconId
    return { icone: id, nome: TOOL_NAMES[id], ...(detalhe ? { detalhe } : {}) }
  }
  return Object.entries(raw as Record<string, unknown>).map(([grupo, items]) => ({
    grupo,
    itens: (Array.isArray(items) ? items : [items]).flatMap((item) => {
      // "- nodejs" ou "- nodejs: Back-end e testes" (com detalhe opcional).
      if (item && typeof item === 'object') {
        return Object.entries(item as Record<string, unknown>).map(([icone, detalhe]) => toItem(icone, asString(detalhe)))
      }
      return [toItem(String(item).trim())]
    }),
  }))
}

function parseProjectFile(
  filePath: string,
  folder: FolderConfig,
  publicDir: string,
  warnings: string[],
): ParsedFile | null {
  const relative = path.relative(process.cwd(), filePath).replace(/\\/g, '/')
  const source = fs.readFileSync(filePath, 'utf8')
  const match = FRONTMATTER_RE.exec(source)
  if (!match) {
    throw new ContentError(`${relative}: o arquivo precisa começar com o bloco de informações entre "---".`)
  }

  let meta: Record<string, unknown>
  try {
    meta = (parseYaml(match[1]) ?? {}) as Record<string, unknown>
  } catch (error) {
    throw new ContentError(`${relative}: erro no bloco de informações (YAML): ${(error as Error).message}`)
  }

  if (meta.rascunho === true) return null

  for (const key of Object.keys(meta)) {
    if (!FRONTMATTER_KEYS.has(key)) warnings.push(`${relative}: campo "${key}" não é conhecido e foi ignorado.`)
  }

  const fileName = path.basename(filePath, path.extname(filePath))
  const slug = asString(meta.slug) || toSlug(fileName)
  const ctx: FileContext = { relative, slug, publicDir, warnings }
  const { fields: body, h1 } = parseBody(source.slice(match[0].length), relative, warnings)

  const titulo = asString(meta.titulo) || h1
  if (!titulo) throw new ContentError(`${relative}: falta "titulo" (no topo do arquivo ou como "# Título").`)
  const subtitulo = asString(meta.subtitulo)
  if (!subtitulo) throw new ContentError(`${relative}: falta "subtitulo".`)

  const tipo = asString(meta.tipo) as ProjectKind | undefined
  if (!tipo || !KINDS.includes(tipo)) {
    throw new ContentError(`${relative}: "tipo" deve ser um de: ${KINDS.join(', ')}.`)
  }

  const categoria = (asString(meta.categoria) as ProjectCategory | undefined) ?? folder.defaultCategory
  if (!folder.allowedCategories.includes(categoria)) {
    throw new ContentError(
      `${relative}: "categoria: ${categoria}" não combina com esta pasta (aceito: ${folder.allowedCategories.join(', ')}).`,
    )
  }

  // Capa, tablet e celular: arquivos capa/tablet/mobile.webp na pasta do projeto.
  // Os campos "capa", "tablet" e "mobile" do topo são o texto alternativo de cada imagem.
  const banner = meta.banner ? resolveImage(String(meta.banner), ctx) : findProjectImage('capa', ctx)
  const bannerTablet = meta.bannerTablet ? resolveImage(String(meta.bannerTablet), ctx) : findProjectImage('tablet', ctx)
  const bannerMobile = meta.bannerMobile ? resolveImage(String(meta.bannerMobile), ctx) : findProjectImage('mobile', ctx)
  if (!banner) {
    warnings.push(`${relative}: sem capa; coloque public/images/projects/${slug}/capa.webp (o card vai usar a imagem reserva).`)
  }

  const skills = Array.isArray(meta.skills) ? meta.skills.map(String) : []
  const pick = <K extends BodyField>(key: K) => (body[key] ?? meta[key]) as ProjectJsonEntry[K]

  const galeria = pick('galeria')?.map((item) => ({ ...item, src: resolveImage(item.src, ctx) }))
  const decisoes = pick('decisoes')?.map((decision) =>
    decision.imagem ? { ...decision, imagem: { ...decision.imagem, src: resolveImage(decision.imagem.src, ctx) } } : decision,
  )

  const optional = {
    destaque: meta.destaque === true ? true : undefined,
    selo: asString(meta.selo),
    formato: asString(meta.formato),
    bannerTablet,
    bannerTabletAlt: bannerTablet ? asString(meta.tablet ?? meta.bannerTabletAlt) || `${titulo} no tablet` : undefined,
    bannerMobile,
    bannerMobileAlt: bannerMobile ? asString(meta.mobile ?? meta.bannerMobileAlt) || `${titulo} no celular` : undefined,
    contexto: asString(meta.contexto),
    papel: asString(meta.papel),
    relacionados: Array.isArray(meta.relacionados) ? meta.relacionados.map(String) : undefined,
    ano: asString(meta.ano),
    descricao: pick('descricao'),
    destaques: pick('destaques'),
    problema: pick('problema'),
    decisoes,
    resultados: pick('resultados'),
    reflexao: pick('reflexao'),
    galeria,
    linksExtras: parseLinks(meta, ctx),
    ferramentas: parseTools(meta.ferramentas, ctx),
  }

  const entry: ProjectJsonEntry = {
    id: asString(meta.id) || slug,
    slug,
    categoria,
    tipo,
    banner: banner ?? '',
    bannerAlt: asString(meta.capa ?? meta.bannerAlt) || titulo,
    titulo,
    subtitulo,
    skills,
    linkCodigo: asString(meta.codigo ?? meta.linkCodigo) ?? '',
    linkProjeto: asString(meta.site ?? meta.linkProjeto) ?? '',
  }
  for (const [key, value] of Object.entries(optional)) {
    if (value !== undefined && value !== '') (entry as unknown as Record<string, unknown>)[key] = value
  }

  const ordem = typeof meta.ordem === 'number' ? meta.ordem : Number.POSITIVE_INFINITY
  if (Number.isFinite(ordem)) entry.ordem = ordem
  return { entry, section: folder.section, ordem, fileName, autoRelated: meta.relacionados === undefined }
}

/** Prefixo de família (<origem>-<nome>): "fiap-mutirao-citizen-tech" e "fiap-mutirao-design-system" são da mesma família. */
const slugFamily = (slug: string) => slug.split('-').slice(0, 2).join('-')

/**
 * Lê todas as pastas de `content/` e monta os projetos por seção.
 * Quando `locale` é informado (ex.: `'en'`), procura traduções em `content/<locale>/<pasta>/<arquivo>.md`
 * e faz fallback automático para o arquivo base em português quando não existir tradução.
 */
export function loadProjects(contentDir: string, publicDir: string, locale?: string): LoadedProjects {
  const warnings: string[] = []
  const files: string[] = []
  const parsed: ParsedFile[] = []
  const localeRoot = locale && locale !== 'pt-BR' ? path.join(contentDir, locale) : null

  for (const [folderName, folder] of Object.entries(FOLDERS)) {
    const dir = path.join(contentDir, folderName)
    if (!fs.existsSync(dir)) continue
    for (const name of fs.readdirSync(dir).sort()) {
      // Arquivos que começam com "_" (como _modelo.md) são ignorados.
      if (!name.toLowerCase().endsWith('.md') || name.startsWith('_')) continue
      const baseFilePath = path.join(dir, name)
      const localizedFilePath = localeRoot ? path.join(localeRoot, folderName, name) : null
      const hasLocalized = Boolean(localizedFilePath && fs.existsSync(localizedFilePath))
      const filePath = hasLocalized && localizedFilePath ? localizedFilePath : baseFilePath

      files.push(baseFilePath)
      if (hasLocalized && localizedFilePath) files.push(localizedFilePath)

      const item = parseProjectFile(filePath, folder, publicDir, warnings)
      if (item) parsed.push(item)
    }
  }

  // IDs e slugs precisam ser únicos, porque viram URLs.
  const seenIds = new Map<string, string>()
  const seenSlugs = new Map<string, string>()
  for (const { entry, fileName } of parsed) {
    if (seenIds.has(entry.id)) throw new ContentError(`id "${entry.id}" repetido em ${seenIds.get(entry.id)} e ${fileName}.`)
    if (seenSlugs.has(entry.slug!)) {
      throw new ContentError(`slug "${entry.slug}" repetido em ${seenSlugs.get(entry.slug!)} e ${fileName}.`)
    }
    seenIds.set(entry.id, fileName)
    seenSlugs.set(entry.slug!, fileName)
  }

  // "relacionados": se não for informado, liga projetos de outras seções com a mesma
  // primeira palavra no nome do arquivo. Se for informado, aceita nome do arquivo ou id.
  const bySlug = new Map(parsed.map(({ entry }) => [entry.slug, entry.id]))
  for (const item of parsed) {
    const { entry, fileName } = item
    if (item.autoRelated) {
      const related = parsed
        .filter((other) => other !== item && other.section !== item.section)
        .filter((other) => slugFamily(other.entry.slug!) === slugFamily(entry.slug!))
        .map((other) => other.entry.id)
      if (related.length > 0) entry.relacionados = related
      continue
    }
    entry.relacionados = (entry.relacionados ?? []).map((ref) => {
      if (seenIds.has(ref)) return ref
      const id = bySlug.get(ref)
      if (!id) warnings.push(`${fileName}: "relacionados" aponta para "${ref}", que não existe.`)
      return id ?? ref
    })
    if (entry.relacionados.length === 0) delete entry.relacionados
  }

  const sections: ProjectsBySection = { desenvolvimento: [], design: [], oss: [], blog: [] }
  parsed
    .sort((a, b) => a.ordem - b.ordem || a.fileName.localeCompare(b.fileName))
    .forEach(({ entry, section }) => sections[section].push(entry))

  return { sections, files, warnings }
}

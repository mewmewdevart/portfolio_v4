import path from 'node:path'
import type { Plugin } from 'vite'
import { loadProjects } from './projects-content.ts'

const VIRTUAL_ID = 'virtual:projects'
const VIRTUAL_LOCALE_PREFIX = 'virtual:projects/'
const SUPPORTED_PROJECT_LOCALES = ['pt-BR', 'en'] as const

function toResolvedId(id: string): string {
  return `\0${id}`
}

/**
 * Expõe os projetos de `content/**\/*.md` como `virtual:projects` (padrão pt-BR)
 * e `virtual:projects/<locale>` (com fallback automático para pt-BR quando não traduzido).
 * No `npm run dev`, criar, editar ou apagar um .md recarrega a página sozinho.
 */
export function projectsContent(contentDir: string, publicDir = 'public'): Plugin {
  const root = path.resolve(contentDir)
  const publicRoot = path.resolve(publicDir)
  const imagesRoot = path.join(publicRoot, 'images', 'projects')
  const allResolvedIds = [
    toResolvedId(VIRTUAL_ID),
    ...SUPPORTED_PROJECT_LOCALES.map((locale) => toResolvedId(`${VIRTUAL_LOCALE_PREFIX}${locale}`)),
  ]

  // Recarrega ao mexer nos .md ou ao adicionar/remover imagens (capa.webp é detectada sozinha).
  const isContentFile = (file: string) => {
    const full = path.resolve(file)
    return (full.startsWith(root) && full.toLowerCase().endsWith('.md')) || full.startsWith(imagesRoot)
  }

  return {
    name: 'portfolio-projects-content',
    resolveId(id) {
      if (id === VIRTUAL_ID) return toResolvedId(VIRTUAL_ID)
      if (id.startsWith(VIRTUAL_LOCALE_PREFIX)) {
        const locale = id.slice(VIRTUAL_LOCALE_PREFIX.length)
        if ((SUPPORTED_PROJECT_LOCALES as readonly string[]).includes(locale)) {
          return toResolvedId(id)
        }
      }
    },
    load(id) {
      if (id === toResolvedId(VIRTUAL_ID)) {
        const { sections, files, warnings } = loadProjects(root, publicRoot)
        files.forEach((file) => this.addWatchFile(file))
        warnings.forEach((warning) => this.warn(warning))
        return `export default ${JSON.stringify(sections)}`
      }
      if (id.startsWith(`\0${VIRTUAL_LOCALE_PREFIX}`)) {
        const locale = id.slice(`\0${VIRTUAL_LOCALE_PREFIX}`.length)
        const { sections, files, warnings } = loadProjects(root, publicRoot, locale)
        files.forEach((file) => this.addWatchFile(file))
        warnings.forEach((warning) => this.warn(warning))
        return `export default ${JSON.stringify(sections)}`
      }
    },
    configureServer(server) {
      server.watcher.add([root, imagesRoot])
      const reload = (file: string) => {
        if (!isContentFile(file)) return
        for (const resolvedId of allResolvedIds) {
          const mod = server.moduleGraph.getModuleById(resolvedId)
          if (mod) server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload)
      server.watcher.on('change', (file) => file.toLowerCase().endsWith('.md') && reload(file))
      server.watcher.on('unlink', reload)
    },
  }
}

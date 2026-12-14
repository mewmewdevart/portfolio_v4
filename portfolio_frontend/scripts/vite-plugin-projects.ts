import path from 'node:path'
import type { Plugin } from 'vite'
import { loadProjects } from './projects-content.ts'

const VIRTUAL_ID = 'virtual:projects'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

/**
 * Expõe os projetos de `content/**\/*.md` como o módulo `virtual:projects`.
 * No `npm run dev`, criar, editar ou apagar um .md recarrega a página sozinho.
 */
export function projectsContent(contentDir: string, publicDir = 'public'): Plugin {
  const root = path.resolve(contentDir)
  const publicRoot = path.resolve(publicDir)
  const imagesRoot = path.join(publicRoot, 'images', 'projects')
  // Recarrega ao mexer nos .md ou ao adicionar/remover imagens (capa.webp é detectada sozinha).
  const isContentFile = (file: string) => {
    const full = path.resolve(file)
    return (full.startsWith(root) && full.toLowerCase().endsWith('.md')) || full.startsWith(imagesRoot)
  }

  return {
    name: 'portfolio-projects-content',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id !== RESOLVED_ID) return
      const { sections, files, warnings } = loadProjects(root, publicRoot)
      files.forEach((file) => this.addWatchFile(file))
      warnings.forEach((warning) => this.warn(warning))
      return `export default ${JSON.stringify(sections)}`
    },
    configureServer(server) {
      server.watcher.add([root, imagesRoot])
      const reload = (file: string) => {
        if (!isContentFile(file)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload)
      server.watcher.on('change', (file) => file.toLowerCase().endsWith('.md') && reload(file))
      server.watcher.on('unlink', reload)
    },
  }
}

import '@fontsource-variable/inter'
import '@fontsource/caveat/latin-600.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import { initConsoleEasterEgg } from './lib/consoleEasterEgg.ts'
import './styles/index.css'

initConsoleEasterEgg()

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element #root not found')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}

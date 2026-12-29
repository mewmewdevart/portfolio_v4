import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')
const publicDir = path.join(rootDir, 'public')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildSeoHead(seo, siteName) {
  const jsonLdScripts = seo.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n')

  return [
    `    <title>${escapeHtml(seo.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(seo.description)}" />`,
    `    <meta name="robots" content="${escapeHtml(seo.robots)}" />`,
    `    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    `    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `    <meta property="og:locale" content="${escapeHtml(seo.ogLocale || 'pt_BR')}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `    <meta property="og:title" content="${escapeHtml(seo.ogTitle)}" />`,
    `    <meta property="og:description" content="${escapeHtml(seo.ogDescription)}" />`,
    `    <meta property="og:url" content="${escapeHtml(seo.ogUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    jsonLdScripts,
  ]
    .filter(Boolean)
    .join('\n')
}

function buildSitemapXml(routes, siteUrl) {
  const urls = routes
    .map((route) => {
      const loc = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <changefreq>${escapeXml(route.changefreq)}</changefreq>`,
        `    <priority>${escapeXml(route.priority)}</priority>`,
        '  </url>',
      ].join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function buildRobotsTxt(siteUrl) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}

function buildLlmsTxt({ siteUrl, siteConfig, profile, allShowcaseSections, prioritizeShowcaseItems, socialLinks }) {
  const lines = [
    `# ${siteConfig.name} (${siteConfig.shortName})`,
    '',
    `> Portfólio oficial de ${siteConfig.name}, ${siteConfig.role} na F1RST (Santander), baseada em ${siteConfig.location}. Especialista em React, Angular, TypeScript, Design Systems, acessibilidade digital (WCAG / ABNT NBR 17225), Core Web Vitals e SEO/AEO técnico.`,
    '',
    '## Sobre',
    '',
    ...profile.bio.flatMap((paragraph) => [paragraph, '']),
    '## Seções',
    '',
    `- [Página inicial](${siteUrl}/): Visão geral, destaques, resumo profissional e vitrine de projetos.`,
    `- [Todos os projetos](${siteUrl}/projetos): Catálogo completo de projetos de desenvolvimento, design e código aberto.`,
    ...allShowcaseSections.map(
      (section) =>
        `- [${section.title}](${siteUrl}/#${encodeURIComponent(section.id)}): ${section.subtitle} (${section.items.length} ${section.items.length === 1 ? 'item' : 'itens'}).`,
    ),
    '',
    '## Cases e Projetos',
    '',
  ]

  for (const section of allShowcaseSections) {
    lines.push(`### ${section.title}`, '')
    for (const item of prioritizeShowcaseItems(section.items)) {
      const caseUrl = `${siteUrl}/projetos/${encodeURIComponent(item.slug)}`
      const tags = [item.tipo, item.awardBadge, item.format].filter(Boolean).join(' · ')
      const extraLinks = [
        item.linkProjeto ? `[Live](${item.linkProjeto})` : '',
        item.linkCodigo ? `[Código](${item.linkCodigo})` : '',
      ]
        .filter(Boolean)
        .join(' | ')
      const suffix = extraLinks ? ` — ${extraLinks}` : ''
      lines.push(`- [${item.title}](${caseUrl}) (${tags}): ${item.subtitle}${suffix}`)
    }
    lines.push('')
  }

  lines.push(
    '## Contato e Perfis',
    '',
    `- E-mail: ${siteConfig.email}`,
    `- Site: ${siteUrl}/`,
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    ...socialLinks.map((social) => `- ${social.label}: ${social.url}`),
    '',
  )

  return lines.join('\n')
}

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
  const {
    allShowcaseSections,
    getPrerenderRoutes,
    prioritizeShowcaseItems,
    profile,
    renderRoute,
    SITE_URL,
    siteConfig,
    socialLinks,
  } = await import(ssrEntryUrl)

  const seoBlockPattern = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
  if (!seoBlockPattern.test(template)) {
    throw new Error('Missing <!--seo:start-->...<!--seo:end--> markers in dist/index.html')
  }

  const rootMarker = '<div id="root"></div>'
  if (!template.includes(rootMarker)) {
    throw new Error('Missing <div id="root"></div> in dist/index.html')
  }

  const routes = getPrerenderRoutes()
  for (const route of routes) {
    const { appHtml, seo } = renderRoute(route.path)
    const headHtml = buildSeoHead(seo, siteConfig.brandName)

    const html = template
      .replace(seoBlockPattern, headHtml)
      .replace(rootMarker, `<div id="root">${appHtml}</div>`)

    const outFile =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html')

    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, html, 'utf-8')
  }

  const sitemapXml = buildSitemapXml(
    routes.filter((route) => route.sitemap !== false),
    SITE_URL,
  )
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8')

  const robotsTxt = buildRobotsTxt(SITE_URL)
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8')
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8')

  const llmsTxt = buildLlmsTxt({
    siteUrl: SITE_URL,
    siteConfig,
    profile,
    allShowcaseSections,
    prioritizeShowcaseItems,
    socialLinks,
  })
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8')
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf-8')

  fs.rmSync(ssrDir, { recursive: true, force: true })
  console.log(`Prerendered ${routes.length} routes and generated sitemap.xml + llms.txt for ${SITE_URL}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

import { Fragment, type ReactNode } from 'react'

// **negrito**, *itálico*, `código` e [texto](url) dentro dos textos escritos em content/*.md.
const TOKEN_RE = /\*\*(.+?)\*\*|\*(?!\s)(.+?)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g

function renderInline(text: string, keyPrefix = ''): ReactNode[] {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  for (const match of text.matchAll(TOKEN_RE)) {
    const index = match.index ?? 0
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index))
    const key = `${keyPrefix}${index}`
    const [, bold, italic, code, linkText, href] = match
    if (bold !== undefined) nodes.push(<strong key={key}>{renderInline(bold, `${key}-`)}</strong>)
    else if (italic !== undefined) nodes.push(<em key={key}>{renderInline(italic, `${key}-`)}</em>)
    else if (code !== undefined)
      nodes.push(
        <code key={key} className="rounded bg-ink/5 px-1 py-0.5 font-mono text-[0.9em]">
          {code}
        </code>,
      )
    else {
      const external = /^https?:\/\//.test(href)
      nodes.push(
        <a
          key={key}
          href={href}
          className="font-medium text-primary-text underline underline-offset-2"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {renderInline(linkText, `${key}-`)}
        </a>,
      )
    }
    lastIndex = index + match[0].length
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

export function InlineMarkdown({ text }: { text: string }) {
  return <Fragment>{renderInline(text)}</Fragment>
}

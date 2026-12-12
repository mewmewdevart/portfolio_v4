import { useCallback, useEffect, useRef, useState } from 'react'

export type CopyState = 'idle' | 'copied' | 'error'

/** Copies text via the Clipboard API with a DOM-input fallback and resets the status automatically. */
export function useCopyToClipboard() {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const showResult = useCallback((result: Exclude<CopyState, 'idle'>) => {
    setCopyState(result)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopyState('idle'), result === 'copied' ? 2200 : 5000)
  }, [])

  const copy = useCallback(
    async (text: string, fallbackContainer?: HTMLElement | null) => {
      try {
        await navigator.clipboard.writeText(text)
        showResult('copied')
      } catch {
        // Fallback for browsers without the async Clipboard API; mounts inside fallbackContainer when given (e.g. a modal <dialog>).
        const input = document.createElement('input')
        input.value = text
        ;(fallbackContainer ?? document.body).appendChild(input)
        input.select()
        let ok: boolean
        try {
          ok = document.execCommand('copy')
        } catch {
          ok = false
        }
        input.remove()
        showResult(ok ? 'copied' : 'error')
      }
    },
    [showResult],
  )

  return { copyState, copied: copyState === 'copied', copy }
}

interface MiniTileProps {
  /** Index selecting one of the CSS/SVG motifs. */
  variant?: number
  /** Disable looping motion animations for a static tile. */
  animated?: boolean
  /** Render all motif elements in dark gray instead of brand-tinted accents. */
  monochrome?: boolean
  className?: string
}

const MOTIF_COUNT = 12

/**
 * Small decorative creative-coding tile used by TileField (hero sides, mobile grid, links page, and footer).
 * Renders subtle CSS/SVG motifs so focus remains on the central content.
 */
export function MiniTile({ variant = 0, animated = true, monochrome = false, className = '' }: MiniTileProps) {
  const motif = ((variant % MOTIF_COUNT) + MOTIF_COUNT) % MOTIF_COUNT
  const mainFill = monochrome ? 'fill-ink/20' : 'fill-ink/50'
  const mainBg = monochrome ? 'bg-ink/20' : 'bg-ink/45'
  const accentBg = monochrome ? 'bg-ink/15' : 'bg-primary/40'
  const mainStroke = monochrome ? 'stroke-ink/20' : 'stroke-ink/45'
  const accentStroke = monochrome ? 'stroke-ink/15' : 'stroke-primary/45'
  const softStroke = monochrome ? 'stroke-ink/8' : 'stroke-ink/10'
  const mainText = monochrome ? 'text-ink/25' : 'text-ink/50'
  const accentText = monochrome ? 'text-ink/25' : 'text-primary/55'
  const staticBarHeights = ['h-4', 'h-7', 'h-5', 'h-8']

  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-tile bg-page ${className}`}>
      {motif === 0 && (
        <div className="relative grid size-14 place-items-center">
          <div
            className={`absolute size-8 border ${
              monochrome ? 'rounded-md border-ink/10 bg-ink/6' : 'border-ink/20 bg-secondary/35'
            } ${animated ? 'animate-[tile-morph_6s_ease-in-out_infinite]' : ''}`}
          />
          <svg viewBox="0 0 64 64" className="relative size-full overflow-visible" fill="none" aria-hidden="true">
            <g transform="rotate(-28 32 32)">
              <ellipse cx="32" cy="32" rx="24" ry="9.5" className={softStroke} strokeWidth="1.4" />
              <ellipse
                cx="32"
                cy="32"
                rx="24"
                ry="9.5"
                className={`${mainStroke} ${animated ? 'animate-[tile-trace_2.8s_linear_infinite]' : ''}`}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="28 84"
              />
            </g>
            <g transform="rotate(28 32 32)">
              <ellipse cx="32" cy="32" rx="24" ry="9.5" className={softStroke} strokeWidth="1.4" />
              <ellipse
                cx="32"
                cy="32"
                rx="24"
                ry="9.5"
                style={animated ? { animationDirection: 'reverse' } : undefined}
                className={`${accentStroke} ${animated ? 'animate-[tile-trace_3.4s_linear_infinite]' : ''}`}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="24 88"
              />
            </g>
            <g transform="rotate(90 32 32)">
              <ellipse cx="32" cy="32" rx="24" ry="9.5" className={softStroke} strokeWidth="1.4" />
              <ellipse
                cx="32"
                cy="32"
                rx="24"
                ry="9.5"
                className={`${monochrome ? 'stroke-ink/15' : 'stroke-ink/35'} ${animated ? 'animate-[tile-trace_4.2s_linear_infinite]' : ''}`}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="20 92"
              />
            </g>
            <path
              d="M32 27.5 L33.5 30.5 L36.5 32 L33.5 33.5 L32 36.5 L30.5 33.5 L27.5 32 L30.5 30.5 Z"
              className={mainFill}
            />
          </svg>
        </div>
      )}

      {motif === 1 && (
        <div
          className={`relative overflow-hidden rounded-md px-2 py-0.5 text-xs font-extrabold tracking-[0.22em] uppercase ${
            monochrome ? 'text-ink/25' : 'text-ink-muted'
          }`}
        >
          <span>CSS</span>
          {animated && <span className={`absolute inset-0 ${mainBg} animate-[tile-wipe_2.8s_ease-in-out_infinite]`} />}
        </div>
      )}

      {motif === 2 && (
        <div className="flex h-8 items-end gap-1.5">
          {[0, 0.18, 0.36, 0.24].map((delay, index) => (
            <span
              key={index}
              style={animated ? { animationDelay: `${delay}s` } : undefined}
              className={`w-1.5 origin-bottom rounded-full ${animated ? 'h-full animate-[tile-bar_1.1s_ease-in-out_infinite]' : staticBarHeights[index]} ${
                index === 2 ? accentBg : mainBg
              }`}
            />
          ))}
        </div>
      )}

      {motif === 3 && (
        <svg viewBox="0 0 64 56" className={`size-10 ${animated ? 'animate-[tile-float_2.6s_ease-in-out_infinite]' : ''}`} fill="none">
          <path
            d="M32 14C26 14 21 7 17 7C13 7 12 14 12 22C9 27 8 34 10 40C12 48 21 52 32 52C43 52 52 48 54 40C56 34 55 27 52 22C52 14 51 7 47 7C43 7 38 14 32 14Z"
            className={monochrome ? 'fill-ink/18' : 'fill-ink/40'}
          />
          <circle cx="23" cy="31" r="3" className="fill-white/90" />
          <circle cx="41" cy="31" r="3" className="fill-white/90" />
        </svg>
      )}

      {motif === 4 && (
        <div className={`flex items-center gap-1 font-mono text-sm font-bold ${mainText}`}>
          <span>&lt;</span>
          <span className={`${accentText} ${animated ? 'animate-[tile-blink_1.4s_ease-in-out_infinite]' : ''}`}>/</span>
          <span>&gt;</span>
        </div>
      )}

      {motif === 5 && (
        <svg
          viewBox="0 0 32 32"
          className={`size-7 ${monochrome ? 'text-ink/20' : 'text-ink/45'} ${animated ? 'animate-[tile-hourglass_3s_ease-in-out_infinite]' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 5h16M8 27h16M10 5c0 6 6 8 6 11s-6 5-6 11M22 5c0 6-6 8-6 11s6 5 6 11" />
        </svg>
      )}

      {motif === 6 && (
        <div className="relative grid size-12 place-items-center">
          <span
            className={`absolute inset-0 rounded-full border-2 ${
              monochrome ? 'border-ink/12' : 'border-ink/25'
            } ${animated ? 'animate-[tile-ripple_2.4s_ease-out_infinite]' : ''}`}
          />
          <span
            style={animated ? { animationDelay: '0.8s' } : undefined}
            className={`absolute rounded-full border-2 ${animated ? 'inset-0 animate-[tile-ripple_2.4s_ease-out_infinite]' : 'inset-2.5'} ${
              monochrome ? 'border-ink/18' : 'border-primary/35'
            }`}
          />
          <span className={`size-2 rounded-full ${mainBg}`} />
        </div>
      )}

      {motif === 7 && (
        <div className="flex items-center gap-2">
          {[0, 0.2, 0.4].map((delay, index) => (
            <span
              key={index}
              style={animated ? { animationDelay: `${delay}s` } : undefined}
              className={`size-2.5 rounded-full ${animated ? 'animate-[tile-float_1.3s_ease-in-out_infinite]' : ''} ${
                index === 1 ? accentBg : mainBg
              }`}
            />
          ))}
        </div>
      )}

      {motif === 8 && (
        <div className={`grid size-8 grid-cols-2 gap-1 ${animated ? 'animate-[tile-orbit_5s_linear_infinite]' : ''}`}>
          <span className={`rounded-xs ${mainBg}`} />
          <span className={`rounded-xs ${monochrome ? 'bg-ink/14' : 'bg-secondary/80'}`} />
          <span className={`rounded-xs ${monochrome ? 'bg-ink/8' : 'bg-ink/15'}`} />
          <span className={`rounded-xs ${monochrome ? 'bg-ink/18' : 'bg-primary/35'}`} />
        </div>
      )}

      {motif === 9 && (
        <div className="grid grid-cols-3 gap-1">
          {[1, 0, 1, 1, 1, 1, 0, 1, 0].map((active, index) => (
            <span
              key={index}
              style={animated ? { animationDelay: `${index * 0.12}s` } : undefined}
              className={`size-2 rounded-[2px] ${
                active
                  ? `${accentBg} ${animated ? 'animate-[tile-blink_2.2s_ease-in-out_infinite]' : ''}`
                  : monochrome
                    ? 'bg-ink/8'
                    : 'bg-ink/15'
              }`}
            />
          ))}
        </div>
      )}

      {motif === 10 && (
        <svg viewBox="0 0 36 36" className={`size-8 ${animated ? 'animate-[tile-orbit_1.8s_linear_infinite]' : ''}`}>
          <circle cx="18" cy="18" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" className={monochrome ? 'text-ink/8' : 'text-ink/15'} />
          <circle cx="18" cy="18" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="24 60" strokeLinecap="round" className={monochrome ? 'text-ink/20' : 'text-ink/45'} />
        </svg>
      )}

      {motif === 11 && (
        <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16%,black_84%,transparent)]">
          <div
            className={`flex w-max gap-3 whitespace-nowrap text-[10px] font-bold tracking-[0.2em] uppercase ${
              monochrome ? 'text-ink/25' : 'text-ink-muted'
            } ${animated ? 'animate-[tile-marquee_7s_linear_infinite]' : 'mx-auto'}`}
          >
            <span>UI · A11Y · CODE ·</span>
            {animated && <span>UI · A11Y · CODE ·</span>}
          </div>
        </div>
      )}
    </div>
  )
}

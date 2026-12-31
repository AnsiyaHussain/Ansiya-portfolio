import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import './IntroAnimation.css'

export const INTRO_STORAGE_KEY = 'ansiya-portfolio-intro-played'

type TokenKind = 'keyword' | 'className' | 'string' | 'plain' | 'muted' | 'cmd'

interface CodeToken {
  text: string
  kind: TokenKind
}

interface CodeLine {
  isTerminal?: boolean
  tokens: CodeToken[]
}

const CODE_LINES: CodeLine[] = [
  {
    tokens: [
      { text: 'class', kind: 'keyword' },
      { text: ' ', kind: 'plain' },
      { text: 'Developer', kind: 'className' },
      { text: ':', kind: 'muted' },
    ],
  },
  {
    tokens: [
      { text: '    name  ', kind: 'plain' },
      { text: '=', kind: 'muted' },
      { text: ' ', kind: 'plain' },
      { text: '"Ansiya Hussain"', kind: 'string' },
    ],
  },
  {
    tokens: [
      { text: '    role  ', kind: 'plain' },
      { text: '=', kind: 'muted' },
      { text: ' ', kind: 'plain' },
      { text: '"Python Full Stack Developer"', kind: 'string' },
    ],
  },
  {
    tokens: [
      { text: '    based ', kind: 'plain' },
      { text: '=', kind: 'muted' },
      { text: ' ', kind: 'plain' },
      { text: '"Kerala, India"', kind: 'string' },
    ],
  },
  { tokens: [] },
  {
    isTerminal: true,
    tokens: [
      { text: '$ ', kind: 'muted' },
      { text: 'python', kind: 'keyword' },
      { text: ' ', kind: 'plain' },
      { text: 'portfolio.py', kind: 'cmd' },
    ],
  },
]

const TOTAL_CHARS = CODE_LINES.reduce(
  (sum, line) => sum + line.tokens.reduce((s, t) => s + t.text.length, 0),
  0
)

export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
    if (window.location.hash) return false
    if (sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') return false
    return true
  } catch {
    return false
  }
}

function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    // sessionStorage blocked or unavailable
  }
}

function getEditorMetrics() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const isMobile = vw < 768
  const width = isMobile ? vw * 0.92 : vw * 0.73
  const height = isMobile ? Math.min(vh * 0.64, 460) : vh * 0.75
  const insetY = Math.max(0, (vh - height) / 2)
  const insetX = Math.max(0, (vw - width) / 2)
  const radius = isMobile ? 12 : 14
  return { vw, vh, width, height, insetY, insetX, radius }
}

function clearHomepageStyles(homeEl: HTMLElement | null) {
  document.documentElement.classList.remove('is-intro-active')
  document.body.style.overflow = ''
  document.documentElement.style.backgroundColor = ''
  const isDark = document.documentElement.classList.contains('dark')
  document.documentElement.style.backgroundColor = isDark ? '#292522' : '#F6F1E9'
  if (homeEl) {
    homeEl.style.removeProperty('clip-path')
    homeEl.style.removeProperty('transform')
    homeEl.style.removeProperty('transform-origin')
    homeEl.style.removeProperty('opacity')
    homeEl.style.removeProperty('visibility')
    homeEl.style.removeProperty('pointer-events')
    homeEl.style.removeProperty('position')
    homeEl.style.removeProperty('z-index')
    homeEl.style.removeProperty('will-change')
  }
}

export function IntroAnimation({
  targetSelector = '.sp',
  onComplete,
}: {
  targetSelector?: string
  onComplete: () => void
}) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const chromeRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const progressWrapRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLDivElement>(null)
  const progressTextRef = useRef<HTMLSpanElement>(null)
  const skipBtnRef = useRef<HTMLButtonElement>(null)
  const charRefs = useRef<HTMLSpanElement[]>([])
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const finishedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    timelineRef.current?.kill()
    timelineRef.current = null
    markIntroPlayed()
    clearHomepageStyles(document.querySelector<HTMLElement>(targetSelector))
    onCompleteRef.current()
  }, [targetSelector])

  useEffect(() => {
    finishedRef.current = false
    const homeEl = document.querySelector<HTMLElement>(targetSelector)
    const backdropEl = backdropRef.current
    const surfaceEl = surfaceRef.current
    const chromeEl = chromeRef.current
    const headerEl = headerRef.current
    const bodyEl = bodyRef.current
    const cursorEl = cursorRef.current
    const progressWrapEl = progressWrapRef.current
    const progressFillEl = progressFillRef.current
    const progressTextEl = progressTextRef.current
    const skipBtnEl = skipBtnRef.current

    if (
      !backdropEl ||
      !surfaceEl ||
      !chromeEl ||
      !headerEl ||
      !bodyEl ||
      !cursorEl ||
      !progressWrapEl ||
      !progressFillEl ||
      !progressTextEl
    ) {
      finishIntro()
      return
    }

    // Ensure flash-free lock & scroll prevention
    const prevOverflow = document.body.style.overflow
    document.documentElement.classList.add('is-intro-active')
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)

    const isDark = document.documentElement.classList.contains('dark')
    const targetBg = isDark ? '#292522' : '#F6F1E9'

    const { width, height, insetY, insetX, radius } = getEditorMetrics()

    // Position the real homepage clipped strictly to the editor window
    if (homeEl) {
      gsap.set(homeEl, {
        position: 'relative',
        zIndex: 910,
        visibility: 'hidden',
        opacity: 0,
        scale: 1.1,
        transformOrigin: '50% 50vh',
        pointerEvents: 'none',
        clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px round ${radius}px)`,
        willChange: 'clip-path, transform, opacity',
      })
    }

    // Initial editor shell & chrome state
    gsap.set([surfaceEl, chromeEl], {
      width,
      height,
      borderRadius: radius,
      opacity: 0,
      scale: 0.96,
      transformOrigin: 'center center',
    })
    gsap.set(progressWrapEl, { opacity: 0, y: 6 })
    gsap.set(progressFillEl, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(cursorEl, { opacity: 1 })

    // Place cursor at start of line 1
    const moveCursorAfter = (charIndex: number) => {
      if (!cursorEl || !bodyEl) return
      if (charIndex < 0) {
        const firstLine = lineRefs.current[0]
        if (firstLine) firstLine.prepend(cursorEl)
        return
      }
      const targetChar = charRefs.current[charIndex]
      if (targetChar && targetChar.parentNode) {
        targetChar.after(cursorEl)
      }
    }

    // Reset all character spans hidden
    charRefs.current.forEach((span) => {
      if (span) span.style.display = 'none'
    })
    lineRefs.current.forEach((line, idx) => {
      if (line) line.style.visibility = idx === 0 ? 'visible' : 'hidden'
    })
    moveCursorAfter(-1)
    progressTextEl.textContent = 'Building portfolio... 0%'

    // Map each character index to its line index for progressive line visibility
    const charLineMap: number[] = []
    CODE_LINES.forEach((line, lineIdx) => {
      const count = line.tokens.reduce((s, t) => s + t.text.length, 0)
      for (let i = 0; i < count; i++) charLineMap.push(lineIdx)
    })

    let lastShownCount = 0
    let disposed = false
    let fallbackTimer = 0

    const startTimeline = () => {
      if (disposed || finishedRef.current) return

      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro()
        },
      })
      timelineRef.current = tl

      // Stage 1 — Editor appears (0.0s -> 0.3s)
      tl.to(
        [surfaceEl, chromeEl],
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        },
        0
      )

      // Stage 2 — Code typing (0.3s -> 4.0s)
      const typeState = { count: 0 }
      tl.to(
        typeState,
        {
          count: TOTAL_CHARS,
          duration: 3.7,
          ease: 'none',
          onUpdate: () => {
            const current = Math.floor(typeState.count)
            if (current === lastShownCount) return
            for (let i = lastShownCount; i < current; i++) {
              const span = charRefs.current[i]
              if (span) span.style.display = 'inline'
              const lineIdx = charLineMap[i]
              if (lineIdx !== undefined) {
                const lineEl = lineRefs.current[lineIdx]
                if (lineEl) lineEl.style.visibility = 'visible'
              }
            }
            if (current > 0) moveCursorAfter(current - 1)
            lastShownCount = current
          },
        },
        0.3
      )

      // Stage 3 — Build progress (4.1s -> 5.0s)
      tl.to(
        progressWrapEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        4.1
      )

      const buildState = { pct: 0 }
      tl.to(
        progressFillEl,
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        4.1
      )
      tl.to(
        buildState,
        {
          pct: 100,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => {
            const rounded = Math.round(buildState.pct)
            if (rounded < 100) {
              progressTextEl.textContent = `Building portfolio... ${rounded}%`
            } else {
              progressTextEl.textContent = 'Portfolio ready'
            }
          },
          onComplete: () => {
            progressTextEl.textContent = 'Portfolio ready'
            progressTextEl.classList.add('is-ready')
          },
        },
        4.1
      )

      // Stage 4 — Hold (5.0s -> 5.3s) naturally handled by next tween start time

      // Stage 5 — Cinematic editor-to-homepage expansion (5.3s -> 7.5s)
      const expandProxy = { p: 0 }
      const startMetrics = getEditorMetrics()

      tl.call(
        () => {
          cursorEl.classList.add('is-stopped')
          if (homeEl) homeEl.style.visibility = 'visible'
        },
        [],
        5.3
      )

      // Synchronized window expansion + real homepage clip-path reveal
      tl.to(
        expandProxy,
        {
          p: 1,
          duration: 2.2,
          ease: 'power3.inOut',
          onUpdate: () => {
            const p = expandProxy.p
            const curW = startMetrics.width + (startMetrics.vw - startMetrics.width) * p
            const curH = startMetrics.height + (startMetrics.vh - startMetrics.height) * p
            const curR = startMetrics.radius * (1 - p)
            const curIY = startMetrics.insetY * (1 - p)
            const curIX = startMetrics.insetX * (1 - p)

            surfaceEl.style.width = `${curW}px`
            surfaceEl.style.height = `${curH}px`
            surfaceEl.style.borderRadius = `${curR}px`
            surfaceEl.style.borderColor = `rgba(90, 74, 62, ${Math.max(0, 1 - p * 1.4)})`

            chromeEl.style.width = `${curW}px`
            chromeEl.style.height = `${curH}px`
            chromeEl.style.borderRadius = `${curR}px`

            if (homeEl) {
              homeEl.style.clipPath = `inset(${curIY}px ${curIX}px ${curIY}px ${curIX}px round ${curR}px)`
            }
          },
        },
        5.3
      )

      // Melt editor surface into homepage cream/theme background (5.3s -> 6.5s)
      tl.to(
        surfaceEl,
        {
          backgroundColor: targetBg,
          boxShadow: '0 0 0 rgba(0,0,0,0)',
          duration: 1.2,
          ease: 'power2.inOut',
        },
        5.3
      )

      // Blur and dissolve editor code, header, cursor, and progress bar (5.3s -> 6.5s)
      tl.to(
        chromeEl,
        {
          opacity: 0,
          filter: 'blur(12px)',
          duration: 1.2,
          ease: 'power2.inOut',
        },
        5.3
      )

      // Reveal the real rendered React homepage inside the expanding window (5.9s -> 7.3s)
      if (homeEl) {
        tl.to(
          homeEl,
          {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: 'power3.out',
          },
          5.9
        )
      }

      // Gently fade Skip button near the end
      if (skipBtnEl) {
        tl.to(skipBtnEl, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 6.9)
      }
    }

    // Preload monospace font briefly (capped at 400ms so offline/slow fonts never stall)
    const fontPromise = document.fonts?.load
      ? document.fonts.load('400 14px "JetBrains Mono"').catch(() => undefined)
      : Promise.resolve()

    const timeoutPromise = new Promise<void>((resolve) => {
      fallbackTimer = window.setTimeout(resolve, 400)
    })

    Promise.race([fontPromise, timeoutPromise]).then(() => {
      window.clearTimeout(fallbackTimer)
      startTimeline()
    })

    // Allow Escape key to skip
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      disposed = true
      window.clearTimeout(fallbackTimer)
      window.removeEventListener('keydown', onKey)
      timelineRef.current?.kill()
      timelineRef.current = null
      if (!finishedRef.current) {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [finishIntro, targetSelector])

  // Build flat character span references once
  let globalCharIdx = 0

  return (
    <div
      ref={overlayRef}
      className="ia-root"
      role="dialog"
      aria-modal="true"
      aria-label="Developer portfolio introduction animation"
    >
      <div ref={backdropRef} className="ia-backdrop" aria-hidden="true" />
      <div ref={surfaceRef} className="ia-editor-surface" aria-hidden="true" />

      <div ref={chromeRef} className="ia-editor-chrome" aria-hidden="true">
        <div ref={headerRef} className="ia-header">
          <div className="ia-dots">
            <span className="ia-dot ia-dot-1" />
            <span className="ia-dot ia-dot-2" />
            <span className="ia-dot ia-dot-3" />
          </div>
          <span className="ia-title">portfolio.py</span>
          <span className="ia-header-spacer" />
        </div>

        <div ref={bodyRef} className="ia-body">
          <div className="ia-code">
            {CODE_LINES.map((line, lineIdx) => (
              <div
                key={lineIdx}
                ref={(el) => {
                  lineRefs.current[lineIdx] = el
                }}
                className={`ia-line ${line.isTerminal ? 'ia-terminal-line' : ''}`}
              >
                <span className="ia-lineno">{line.isTerminal ? '>' : lineIdx < 4 ? lineIdx + 1 : ''}</span>
                <span className="ia-line-content">
                  {line.tokens.map((token, tIdx) =>
                    Array.from(token.text).map((ch, cIdx) => {
                      const idx = globalCharIdx++
                      return (
                        <span
                          key={`${tIdx}-${cIdx}`}
                          ref={(el) => {
                            if (el) charRefs.current[idx] = el
                          }}
                          className={`ia-tok-${token.kind}`}
                          style={{ display: 'none' }}
                        >
                          {ch}
                        </span>
                      )
                    })
                  )}
                </span>
              </div>
            ))}
            <span ref={cursorRef} className="ia-cursor" />
          </div>

          <div ref={progressWrapRef} className="ia-progress">
            <div className="ia-progress-meta">
              <span ref={progressTextRef} className="ia-progress-text">
                Building portfolio... 0%
              </span>
            </div>
            <div className="ia-progress-track">
              <div ref={progressFillRef} className="ia-progress-fill" />
            </div>
          </div>
        </div>
      </div>

      <button
        ref={skipBtnRef}
        type="button"
        className="ia-skip"
        onClick={finishIntro}
      >
        Skip
      </button>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import './Intro.css'

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

/** One canvas, one timeline: name fades in, becomes dots, dots become the photo. */
export function Intro({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    const photo = document.querySelector<HTMLImageElement>('.sp-portrait img')
    if (!ctx || !photo) { onDone(); return }
    let raf = 0
    let stopped = false

    const run = async () => {
      // load everything first, so nothing jumps in the middle of the animation
      await Promise.all([photo.decode(), document.fonts.load('700 100px "Cormorant Garamond"')]).catch(() => {})
      if (stopped) return

      const W = canvas.clientWidth, H = canvas.clientHeight
      const dpr = window.devicePixelRatio || 1
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.scale(dpr, dpr)
      const r = photo.getBoundingClientRect()
      const step = W < 760 ? 5 : 6

      const size = Math.min(W * 0.16, 130)
      const isDark = document.documentElement.classList.contains('dark')
      const bgHex = isDark ? '#292522' : '#F6F1E9'
      const textHex = isDark ? '#F6F1E9' : '#292522'
      const startRgb = isDark ? [246, 241, 233] : [41, 37, 34]

      const writeName = (g: CanvasRenderingContext2D) => {
        g.fillStyle = textHex
        g.textAlign = 'center'
        g.textBaseline = 'middle'
        g.font = `700 ${size}px "Cormorant Garamond", serif`
        g.fillText('A N S I Y A', W / 2, H / 2)
        const line = g.createLinearGradient(W * 0.25, 0, W * 0.75, 0)
        line.addColorStop(0, 'transparent')
        line.addColorStop(0.5, '#C29B70')
        line.addColorStop(1, 'transparent')
        g.fillStyle = line
        g.fillRect(W * 0.25, H / 2 + size * 0.6, W * 0.5, 1)
      }

      const sample = (paint: (g: CanvasRenderingContext2D) => void) => {
        const off = document.createElement('canvas')
        off.width = W
        off.height = H
        const g = off.getContext('2d', { willReadFrequently: true })!
        paint(g)
        const d = g.getImageData(0, 0, W, H).data
        const points: { x: number; y: number; v: number }[] = []
        for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
          const i = (y * W + x) * 4
          if (d[i + 3] > 128) points.push({ x, y, v: d[i] })
        }
        return points
      }

      // sorted left to right, so each dot travels a short, smooth path
      const name = sample(writeName).sort((a, b) => a.x - b.x)
      const face = sample(g => g.drawImage(photo, r.left, r.top, r.width, r.height)).sort((a, b) => a.x - b.x)
      if (!name.length || !face.length) { onDone(); return }

      // dots with a similar final shade are drawn together, which keeps it fast
      const groups = Array.from({ length: 16 }, () => [] as { sx: number; sy: number; tx: number; ty: number; delay: number }[])
      face.forEach((p, i) => {
        const from = name[Math.floor((i / face.length) * name.length)]
        groups[p.v >> 4].push({ sx: from.x, sy: from.y, tx: p.x, ty: p.y, delay: Math.random() * 600 })
      })

      const DOTS = 2200   // name has faded in and been held
      const PHOTO = 4900  // dots are in place
      const END = 5900    // photo is fully sharp
      let start = 0

      const draw = (now: number) => {
        start ||= now
        const t = now - start
        ctx.fillStyle = bgHex
        ctx.fillRect(0, 0, W, H)

        // 1. name fades in, then fades gently into the dots
        const nameAlpha = t < DOTS ? clamp((t - 200) / 1300) : 1 - clamp((t - DOTS) / 500)
        if (nameAlpha > 0) {
          ctx.globalAlpha = nameAlpha
          writeName(ctx)
        }

        // 2. dots travel from the letters to the face
        if (t >= DOTS) {
          ctx.globalAlpha = clamp((t - DOTS) / 350)
          groups.forEach((group, shade) => {
            const p = ease(clamp((t - DOTS - 300) / 2100))
            const target = shade * 16 + 8
            const rCol = Math.round(startRgb[0] + (target - startRgb[0]) * p)
            const gCol = Math.round(startRgb[1] + (target - startRgb[1]) * p)
            const bCol = Math.round(startRgb[2] + (target - startRgb[2]) * p)
            ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`
            for (const pt of group) {
              const e = ease(clamp((t - DOTS - pt.delay) / 2100))
              ctx.fillRect(pt.sx + (pt.tx - pt.sx) * e, pt.sy + (pt.ty - pt.sy) * e, step * 0.6, step * 0.6)
            }
          })
        }

        // 3. the real photo sharpens on top of the dots and stays there
        if (t >= PHOTO) {
          ctx.globalAlpha = ease(clamp((t - PHOTO) / (END - PHOTO)))
          ctx.drawImage(photo, r.left, r.top, r.width, r.height)
        }
        ctx.globalAlpha = 1

        if (t < END) raf = requestAnimationFrame(draw)
        else onDone()
      }
      raf = requestAnimationFrame(draw)
    }

    run()
    return () => { stopped = true; cancelAnimationFrame(raf) }
  }, [onDone])

  return (
    <div className="intro">
      <canvas ref={ref} role="img" aria-label="Ansiya" />
      <button onClick={onDone}>Skip intro</button>
    </div>
  )
}

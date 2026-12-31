import { useEffect, useRef } from 'react'

export function Sparkles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let dots: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = []
    let frame = 0

    const resize = () => {
      canvas.width = innerWidth
      canvas.height = innerHeight
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dots = dots.filter(d => d.life > 0)
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        d.life -= 0.02
        ctx.globalAlpha = Math.max(0, d.life) * (0.4 + Math.random() * 0.4) // subtle twinkle
        ctx.fillStyle = d.size > 1.25 ? '#A64F36' : '#C29B70'
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = dots.length ? requestAnimationFrame(draw) : 0
    }

    const move = (e: PointerEvent) => {
      for (let i = 0; i < 2; i++) {
        dots.push({
          x: e.clientX + (Math.random() - 0.5) * 16,
          y: e.clientY + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 0.6,
          vy: Math.random() * 0.6,
          life: 1,
          size: 0.5 + Math.random() * 1.3,
        })
      }
      if (!frame) frame = requestAnimationFrame(draw)
    }

    resize()
    addEventListener('resize', resize)
    addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100 }}
    />
  )
}
// Cursor trail (desktop), and magnetic buttons

'use client'

import { useEffect, useRef } from 'react'

export default function Effects() {
  const canvas = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    const el = canvas.current
    const ctx = el.getContext('2d')
    let dots = []
    let frame = 0
    let magnet = null
    const resize = () => Object.assign(el, { width: window.innerWidth, height: window.innerHeight })
    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height)
      dots = dots.filter((d) => (d.life -= 0.035) > 0)
      for (const d of dots) {
        ctx.globalAlpha = d.life
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc((d.x += d.dx), (d.y += d.dy), d.life * 4, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = dots.length ? requestAnimationFrame(draw) : 0
    }
    const move = (e) => {
      dots.push({ x: e.clientX, y: e.clientY, dx: Math.random() - 0.5, dy: Math.random() - 0.5, life: 1, color: dots.length % 2 ? '#d9a514' : '#8b4fc4' })
      if (!frame) frame = requestAnimationFrame(draw)

      const next = e.target.closest?.('.float-button, .rounded-button, .magnetic')
      if (magnet && magnet !== next) magnet.style.translate = ''
      magnet = next
      if (!magnet) return
      const box = magnet.getBoundingClientRect()
      magnet.style.translate = `${(e.clientX - box.left - box.width / 2) * 0.2}px ${(e.clientY - box.top - box.height / 2) * 0.3}px`
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55]" />
}

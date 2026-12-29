// Draggable 3D sphere of skill names

'use client'

import { useEffect, useRef } from 'react'

export default function SkillOrbit({ items }) {
  const list = useRef(null)
  const state = useRef({ x: -0.3, y: 0, held: false, lastX: 0, lastY: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    const draw = () => {
      const s = state.current
      if (!s.held && !reduced) s.y += 0.004
      const radius = list.current.clientWidth * 0.38
      Array.from(list.current.children).forEach((el, i, all) => {
        const h = 1 - (2 * (i + 0.5)) / all.length
        const ring = Math.sqrt(1 - h * h)
        const angle = i * 2.39996 + s.y
        const x = Math.cos(angle) * ring
        const z0 = Math.sin(angle) * ring
        const y = h * Math.cos(s.x) - z0 * Math.sin(s.x)
        const z = h * Math.sin(s.x) + z0 * Math.cos(s.x)
        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.8 + z * 0.3})`
        el.style.opacity = 0.65 + z * 0.35
        el.style.zIndex = Math.round((z + 1) * 10)
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  const release = () => (state.current.held = false)

  return (
    <ul
      ref={list}
      aria-label="All skills. Drag to rotate."
      onPointerDown={(e) => {
        Object.assign(state.current, { held: true, lastX: e.clientX, lastY: e.clientY })
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const s = state.current
        if (!s.held) return
        s.y -= (e.clientX - s.lastX) * 0.008
        s.x += (e.clientY - s.lastY) * 0.008
        s.lastX = e.clientX
        s.lastY = e.clientY
      }}
      onPointerUp={release}
      onPointerCancel={release}
      className="relative mx-auto mt-8 aspect-square w-full max-w-md cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      {items.map((item) => (
        <li key={item} className="chip absolute top-1/2 left-1/2 bg-card font-bold whitespace-nowrap">{item}</li>
      ))}
    </ul>
  )
}

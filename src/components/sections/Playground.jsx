'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import Section from '@/components/ui/Section'

const Scene = dynamic(() => import('@/components/three/PlaygroundScene'), { ssr: false })

const STICKERS = [
  ['Clean by design', '5%', '8%'],
  ['Ship it', '68%', '10%'],
  ['UI/UX', '6%', '82%'],
  ['Full-stack', '62%', '84%'],
]

function Sticker({ label, left, top }) {
  const drag = useRef({ x: 0, y: 0, from: null })
  const place = (el, x, y) => {
    Object.assign(drag.current, { x, y })
    el.style.translate = `${x}px ${y}px`
  }
  return (
    <button
      type="button"
      style={{ left, top }}
      className="sticker"
      onPointerDown={(e) => {
        drag.current.from = [e.clientX - drag.current.x, e.clientY - drag.current.y]
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        const { from } = drag.current
        if (from) place(e.currentTarget, e.clientX - from[0], e.clientY - from[1])
      }}
      onPointerUp={() => (drag.current.from = null)}
      onPointerCancel={() => (drag.current.from = null)}
      onKeyDown={(e) => {
        const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]
        if (!step) return
        e.preventDefault()
        place(e.currentTarget, drag.current.x + step[0], drag.current.y + step[1])
      }}
    >
      {label}
    </button>
  )
}

export default function Playground() {
  const box = useRef(null)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState(false)
  const [round, setRound] = useState(0)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting)
      if (entry.isIntersecting) setSeen(true)
    }, { rootMargin: '200px' })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <Section id="playground" className="bg-page text-fg">
      <h2 className="type-h1 text-head">Playground</h2>
      <p className="mt-4">Move your pointer, click a shape to recolor it, and drag the stickers around.</p>
      <div ref={box} className="relative mt-8 h-[70svh] min-h-96 overflow-hidden rounded-2xl bg-primary-dark">
        {seen && <Scene active={active} />}
        {STICKERS.map(([label, left, top]) => (
          <Sticker key={`${label}-${round}`} label={label} left={left} top={top} />
        ))}
      </div>
      <button type="button" className="chip mt-4" onClick={() => setRound(round + 1)}>Reset stickers</button>
    </Section>
  )
}

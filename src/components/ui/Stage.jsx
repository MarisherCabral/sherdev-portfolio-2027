// Loads a 3D scene near the screen and feeds it the scroll progress

'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Scenes = dynamic(() => import('@/components/three/Scenes'), { ssr: false })

export default function Stage({ name, value, onPick, steps, end = 'center 45%', className = 'h-96' }) {
  const box = useRef(null)
  const progressRef = useRef(0)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '150px' })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progressRef.current = 1
      return
    }
    let last = -1
    const update = ({ progress }) => {
      progressRef.current = progress
      if (!steps) return
      const step = Math.min(steps - 1, Math.max(0, Math.floor(((progress - 0.35) / 0.65) * steps)))
      if (step !== last) onPick?.((last = step))
    }
    const trigger = ScrollTrigger.create({ trigger: box.current, start: 'top 90%', end, onUpdate: update, onRefresh: update })
    return () => trigger.kill()
  }, [end, steps, onPick])

  return (
    <div ref={box} aria-hidden="true" className={`stage ${className}`}>
      {near && <Scenes name={name} progressRef={progressRef} value={value} onPick={onPick} />}
    </div>
  )
}

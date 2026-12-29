// 3D quality helper (lowers the 3D resolution on slow devices)

'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RENDER_QUALITY } from '@/config/performance'

export default function AdaptiveQuality() {
  const frames = useRef(0)
  const seconds = useRef(0)
  const hasLowered = useRef(false)

  useFrame((state, delta) => {
    if (hasLowered.current) return

    if (delta > 0.25) {
      frames.current = 0
      seconds.current = 0
      return
    }

    frames.current += 1
    seconds.current += delta
    if (seconds.current < RENDER_QUALITY.checkEverySeconds) return

    const fps = frames.current / seconds.current
    if (fps < RENDER_QUALITY.minimumFps) {
      state.setDpr(RENDER_QUALITY.lowPixelRatio)
      hasLowered.current = true
    }

    frames.current = 0
    seconds.current = 0
  })

  return null
}

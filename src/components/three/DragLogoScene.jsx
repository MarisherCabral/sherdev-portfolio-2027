// Big 3D logo you can grab and spin

'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RENDER_QUALITY } from '@/config/performance'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import Logo3D from './Logo3D'
import LogoFlat from './LogoFlat'
import LogoLights from './LogoLights'
import SceneErrorBoundary from './SceneErrorBoundary'

function Spinner({ spinRef, idle }) {
  const logo = useRef(null)
  useFrame((state, delta) => {
    const s = spinRef.current
    if (!s.held) {
      s.y += s.speed * delta
      s.speed += ((idle ? 0.6 : 0) - s.speed) * Math.min(delta * 2, 1)
    }
    logo.current.rotation.set(s.x, s.y, 0)
  })
  return <Logo3D ref={logo} scale={1.5} />
}

export default function DragLogoScene() {
  const reduced = usePrefersReducedMotion()
  const spinRef = useRef({ x: 0, y: 0, speed: 0.6, held: false, lastX: 0, lastY: 0 })
  const release = () => (spinRef.current.held = false)

  function down(e) {
    Object.assign(spinRef.current, { held: true, speed: 0, lastX: e.clientX, lastY: e.clientY })
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e) {
    const s = spinRef.current
    if (!s.held) return
    const dx = (e.clientX - s.lastX) * 0.01
    s.y += dx
    s.x = Math.max(-0.8, Math.min(0.8, s.x + (e.clientY - s.lastY) * 0.01))
    s.speed = dx * 30
    s.lastX = e.clientX
    s.lastY = e.clientY
  }

  return (
    <div
      role="img"
      aria-label="3D SherDev logo. Drag or use the arrow keys to spin it."
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') spinRef.current.speed = -4
        if (e.key === 'ArrowRight') spinRef.current.speed = 4
      }}
      className="h-64 w-full cursor-grab touch-pan-y active:cursor-grabbing"
    >
      <SceneErrorBoundary fallback={<LogoFlat />}>
        <Canvas dpr={[1, RENDER_QUALITY.maxPixelRatio]} camera={{ position: [0, 0, 4], fov: 30 }}>
          <LogoLights />
          <Suspense fallback={null}>
            <Spinner spinRef={spinRef} idle={!reduced} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}

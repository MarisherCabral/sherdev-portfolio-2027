// Shared building blocks for the 3D scenes

'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, SRGBColorSpace } from 'three'

export const VIOLET = '#7a3fb0'
export const DEEP = '#32104f'
export const GOLD = '#d9a514'
export const LAVENDER = '#c9b4e0'
export const WHITE = '#faf8f5'

// 0 before `from`, 1 after `to`, eased in between
export const ease = (p, from, to) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

export const Mat = ({ c = VIOLET, glow = 0, ...rest }) => (
  <meshStandardMaterial color={c} emissive={c} emissiveIntensity={glow} roughness={0.35} metalness={0.25} {...rest} />
)
export const Box = ({ s, c, glow, ...props }) => (
  <mesh {...props}><boxGeometry args={s} /><Mat c={c} glow={glow} /></mesh>
)
export const Ball = ({ r = 0.2, c, glow, ...props }) => (
  <mesh {...props}><sphereGeometry args={[r, 24, 24]} /><Mat c={c} glow={glow} /></mesh>
)
export const Ring = ({ r, t = 0.04, c = GOLD, glow = 0.15, ...props }) => (
  <mesh {...props}><torusGeometry args={[r, t, 16, 80]} /><Mat c={c} glow={glow} /></mesh>
)

// Text drawn onto a flat surface, so it moves with the shape it sits in
export function Label({ lines, size, color = WHITE, ...props }) {
  const [w, h] = size
  const text = lines.join('\n')
  const map = useMemo(() => {
    const rows = text.split('\n')
    const canvas = Object.assign(document.createElement('canvas'), { width: w * 320, height: h * 320 })
    const ctx = canvas.getContext('2d')
    const step = canvas.height / (rows.length + 0.3)
    Object.assign(ctx, { fillStyle: color, textAlign: 'center', textBaseline: 'middle' })
    rows.forEach((row, i) => {
      let font = step * 0.74
      do ctx.font = `700 ${font--}px system-ui, sans-serif`
      while (ctx.measureText(row).width > canvas.width * 0.92 && font > 10)
      ctx.fillText(row, canvas.width / 2, step * (i + 0.65))
    })
    return Object.assign(new CanvasTexture(canvas), { colorSpace: SRGBColorSpace, anisotropy: 8 })
  }, [text, w, h, color])
  return <mesh {...props}><planeGeometry args={size} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
}

// Flies from `from` to `to` as scroll progress passes `at`
export function Part({ progressRef, at = 0, to = [0, 0, 0], from = [0, -2, -2], float = 0, children }) {
  const group = useRef(null)
  useFrame(({ clock }) => {
    const k = ease(progressRef.current, at, at + 0.3)
    const bob = Math.sin(clock.elapsedTime * 0.8 + at * 9) * float
    group.current.position.set(
      to[0] + from[0] * (1 - k),
      to[1] + from[1] * (1 - k) + bob,
      to[2] + from[2] * (1 - k),
    )
    group.current.scale.setScalar(0.001 + k)
  })
  return <group ref={group}>{children}</group>
}

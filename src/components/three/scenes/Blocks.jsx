import { useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { DEEP, GOLD, LAVENDER, VIOLET, Ball, Box, Label, Mat, Part, ease } from '../kit'

const SKILLS = [
  ['01', 'Frontend', 'Development'],
  ['02', 'Backend', 'Development'],
  ['03', 'Database', 'Management'],
  ['04', 'UI/UX', 'Awareness'],
  ['05', 'Problem', 'Solving'],
  ['06', 'Continuous', 'Learning'],
]

function Shape({ kind, on }) {
  const c = on ? '#a9800f' : VIOLET
  const glow = on ? 0.25 : 0
  if (kind === 0) return <><Box s={[1.4, 1.15, 0.12]} c={c} glow={glow} /><Box s={[1.4, 0.1, 0.16]} c={GOLD} position={[0, 0.54, 0]} /></>
  if (kind === 1) return [-0.39, 0, 0.39].map((y) => <Box key={y} s={[1.4, 0.36, 0.4]} c={c} glow={glow} position={[0, y, -0.14]} />)
  if (kind === 2) return [-0.39, 0, 0.39].map((y) => <mesh key={y} position={[0, y, -0.45]}><cylinderGeometry args={[0.7, 0.7, 0.34, 48]} /><Mat c={c} glow={glow} /></mesh>)
  if (kind === 3) return (
    <>
      <Box s={[1.35, 1.1, 0.08]} c={c} glow={glow} />
      {[[0, 0.55, 1.4, 0.08], [0, -0.55, 1.4, 0.08], [-0.67, 0, 0.08, 1.15], [0.67, 0, 0.08, 1.15]].map(([x, y, w, h]) => <Box key={`${x}${y}`} s={[w, h, 0.18]} c={LAVENDER} position={[x, y, 0]} />)}
    </>
  )
  if (kind === 4) return <><Box s={[1.3, 1.1, 0.2]} c={on ? c : DEEP} glow={glow} /><Ball r={0.2} position={[0.68, 0, 0]} c={c} /><Ball r={0.2} position={[0, 0.58, 0]} c={c} /></>
  return [0.45, 0.8, 1.15].map((h, i) => <Box key={h} s={[0.45, h, 0.2]} c={c} glow={glow} position={[-0.47 + i * 0.47, -0.575 + h / 2, -0.05]} />)
}

export default function Blocks({ progressRef }) {
  const narrow = useThree((s) => s.viewport.aspect < 1)
  const [active, setActive] = useState(0)
  useFrame(() => {
    const next = Math.min(5, Math.floor(ease(progressRef.current, 0.35, 1) * 6))
    if (next !== active) setActive(next)
  })
  const cols = narrow ? 2 : 3
  const rows = 6 / cols
  const spots = SKILLS.map((_, i) => [((i % cols) - (cols - 1) / 2) * 1.75, ((rows - 1) / 2 - Math.floor(i / cols)) * 1.45, 0])
  return (
    <>
      <Part progressRef={progressRef} at={0.4} from={[0, 0, -2]}>
        {Array.from({ length: rows }, (_, r) => <Box key={r} s={[(cols - 1) * 1.75, 0.06, 0.06]} c={GOLD} position={[0, spots[r * cols][1], -0.3]} />)}
        <Box s={[0.06, (rows - 1) * 1.45, 0.06]} c={GOLD} position={[0, 0, -0.3]} />
      </Part>
      {SKILLS.map((lines, i) => (
        <Part key={lines[0]} progressRef={progressRef} at={i * 0.06} to={spots[i]} from={[spots[i][0] * 1.5, spots[i][1] * 1.5, 1.5]}>
          <group scale={i === active ? 1.08 : 1}>
            <Shape kind={i} on={i === active} />
            <Label lines={lines} size={[1.3, 0.95]} position={[0, 0, 0.3]} />
          </group>
        </Part>
      ))}
    </>
  )
}

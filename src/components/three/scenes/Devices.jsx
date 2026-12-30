import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { DEEP, GOLD, LAVENDER, WHITE, Ball, Box, Label, Mat, Part, Ring } from '../kit'

const Pin = (props) => (
  <group {...props}>
    <Ball r={0.2} c={GOLD} glow={0.3} />
    <mesh position={[0, -0.27, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.14, 0.3, 24]} /><Mat c={GOLD} /></mesh>
  </group>
)

function Screen({ src, size, ...props }) {
  const map = useTexture(src)
  return <mesh {...props}><planeGeometry args={size} /><meshBasicMaterial map={map} toneMapped={false} /></mesh>
}

function Panels({ progressRef }) {
  const float = useRef(null)
  useFrame(({ clock }) => float.current.children.forEach((c, i) => (c.position.z = 0.35 + Math.sin(clock.elapsedTime + i * 2) * 0.12)))
  return (
    <>
      <Box s={[2.4, 1.5, 0.1]} c={DEEP} />
      <Box s={[0.4, 0.4, 0.15]} c={DEEP} position={[0, -0.9, 0]} />
      <group ref={float}>
        {[-0.7, 0, 0.7].map((x, i) => <Box key={x} s={[0.55, 0.5, 0.06]} c={i === 1 ? GOLD : LAVENDER} position={[x, 0.3, 0.35]} />)}
      </group>
      {[0.3, 0.55, 0.4, 0.65].map((h, i) => (
        <Part key={i} progressRef={progressRef} at={0.2 + i * 0.1} to={[-0.6 + i * 0.4, -0.65 + h / 2, 0.15]} from={[0, -0.5, 0]}>
          <Box s={[0.22, h, 0.15]} />
        </Part>
      ))}
    </>
  )
}

function Cinema() {
  const ticket = useRef(null)
  useFrame(({ clock }) => (ticket.current.position.y = -0.6 + Math.sin(clock.elapsedTime) * 0.12))
  return (
    <>
      <Box s={[2.5, 1.65, 0.1]} c={DEEP} position={[0, 0, -0.1]} />
      <Screen src="/projects/cinebook.webp" size={[2.35, 1.47]} />
      <group ref={ticket} position={[0.9, -0.6, 0.5]} rotation={[0, 0, 0.25]}>
        <Box s={[1, 0.5, 0.08]} c={GOLD} />
        <Label lines={['ADMIT ONE']} size={[0.9, 0.3]} color={DEEP} position={[0, 0, 0.05]} />
      </group>
    </>
  )
}

const ROUTE = [[-1, 0.5], [-0.3, 0.5], [-0.3, -0.3], [0.8, -0.3]]

function RouteMap() {
  const marker = useRef(null)
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.4) % 1 * (ROUTE.length - 1)
    const i = Math.floor(t)
    const [a, b] = [ROUTE[i], ROUTE[i + 1]]
    marker.current.position.set(a[0] + (b[0] - a[0]) * (t - i), a[1] + (b[1] - a[1]) * (t - i) + 0.35, 0.3)
  })
  return (
    <>
      <Box s={[2.5, 1.7, 0.1]} c={LAVENDER} />
      {ROUTE.slice(1).map(([x, y], i) => {
        const [px, py] = ROUTE[i]
        return <Box key={i} s={[Math.abs(x - px) + 0.08, Math.abs(y - py) + 0.08, 0.06]} c={GOLD} glow={0.3} position={[(x + px) / 2, (y + py) / 2, 0.08]} />
      })}
      <group ref={marker}><Pin scale={0.8} /></group>
    </>
  )
}

function Phone() {
  return (
    <>
      <Box s={[1.05, 2.1, 0.14]} c={DEEP} />
      <Screen src="/projects/agapaygo-1.webp" size={[0.93, 1.95]} position={[0, 0, 0.08]} />
      <Ring r={0.38} position={[0.75, 0.55, 0.3]} />
      <Pin position={[0.75, 0.62, 0.3]} />
    </>
  )
}

const ITEMS = [
  ['AffordaFlow', 'Clinic dashboard', Panels],
  ['CineBook', 'Seat booking', Cinema],
  ['Routiva', 'Commute map', RouteMap],
  ['AgapayGo', 'Offline first aid', Phone],
]

export default function Devices({ progressRef }) {
  const narrow = useThree((s) => s.viewport.aspect < 1)
  const [active, setActive] = useState(0)
  const groups = useRef([])
  useFrame(() => {
    const next = Math.min(3, Math.floor(ease4(progressRef.current)))
    if (next !== active) setActive(next)
    groups.current.forEach((g, i) => g.scale.setScalar(g.scale.x + ((i === next ? 1.25 : 1) - g.scale.x) * 0.1))
  })
  return ITEMS.map(([name, label, Model], i) => {
    const spot = narrow ? [0, 4.5 - i * 2.8, 0] : [i % 2 ? 1.6 : -1.6, i < 2 ? 1.55 : -1.2, 0]
    return (
      <Part key={name} progressRef={progressRef} at={i * 0.15} to={spot} from={[i % 2 ? 3 : -3, 0, -2]}>
        <group ref={(g) => (groups.current[i] = g)}>
          <Model progressRef={progressRef} />
          <Box s={[2, 0.52, 0.1]} c={i === active ? GOLD : DEEP} position={[0, -1.2, 0.4]} />
          <Label lines={[name, label]} size={[1.9, 0.5]} color={i === active ? DEEP : WHITE} position={[0, -1.2, 0.46]} />
        </group>
      </Part>
    )
  })
}

const ease4 = (p) => Math.max(0, (p - 0.3) / 0.7) * 4

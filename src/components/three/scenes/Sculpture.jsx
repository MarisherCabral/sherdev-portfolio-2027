import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DEEP, LAVENDER, Box, Label, Mat, Part, Ring } from '../kit'

const SHARDS = [[-2.3, 1.1], [2.3, -1.1], [-2.2, -1.1], [2.2, 1.2]]

export default function Sculpture({ progressRef, still }) {
  const rings = useRef(null)
  const orbs = useRef(null)
  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime
    rings.current.rotation.set(progressRef.current * 2, t * 0.2, 0)
    orbs.current.children.forEach((orb, i) => {
      const a = t * (0.2 + i * 0.07) + i * 2.1
      orb.position.set(Math.cos(a) * (2 + i * 0.2), Math.sin(a * 1.3) * 1.3, Math.sin(a) * 0.8)
    })
  })
  return (
    <>
      <Part progressRef={progressRef}>
        <Box s={[3, 1.7, 0.2]} c={DEEP} position={[0, 0, 0.5]} />
        <Label lines={['More Than Just', 'Writing Code']} size={[2.8, 1]} position={[0, 0.25, 0.62]} />
      </Part>
      <Part progressRef={progressRef} at={0.6} from={[0, -1, 0]}>
        <Label lines={['Design · Development', 'Problem-solving']} size={[2.6, 0.55]} position={[0, -0.52, 0.63]} color="#f0c75e" />
      </Part>
      <group position={[0, 0, -1.7]}><group ref={rings}><Ring r={1.9} /><Ring r={2.15} rotation={[1.1, 0.5, 0]} /></group></group>
      {SHARDS.map(([x, y], i) => (
        <Part key={i} progressRef={progressRef} at={i * 0.12} to={[x, y, 0]} from={[x, y, -3]} float={0.1}>
          <mesh rotation={[i, i, 0]}><octahedronGeometry args={[0.38]} /><Mat flatShading /></mesh>
        </Part>
      ))}
      <group ref={orbs}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}><sphereGeometry args={[0.2, 24, 24]} /><Mat c={LAVENDER} transparent opacity={0.6} /></mesh>
        ))}
      </group>
    </>
  )
}

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { GOLD, LAVENDER, VIOLET, Ball, Label, Mat, Part, Ring, ease } from '../kit'

export default function Portal({ progressRef, still }) {
  const layers = useRef(null)
  const lights = useRef(null)
  const dust = useRef(null)
  useFrame(({ clock }) => {
    const p = progressRef.current
    layers.current.children.forEach((layer, i) => (layer.position.z = -i * 0.6 * ease(p, 0.3, 1)))
    lights.current.rotation.z = -p * Math.PI * 2 - (still ? 0 : clock.elapsedTime * 0.3)
    if (!still) dust.current.rotation.z = Math.sin(clock.elapsedTime * 0.15) * 0.5
  })
  return (
    <>
      <Part progressRef={progressRef} from={[0, 0, -5]}>
        <group ref={layers}>
          {[1.75, 1.5, 1.25].map((r) => (
            <group key={r}>
              <Ring r={r} t={0.09} c={VIOLET} />
              <Ring r={r + 0.11} t={0.018} glow={0.8} />
              <mesh><circleGeometry args={[r, 64]} /><meshStandardMaterial color={LAVENDER} transparent opacity={0.07} depthWrite={false} /></mesh>
            </group>
          ))}
        </group>
        <group ref={lights}>
          {[0, Math.PI].map((a) => <Ball key={a} r={0.1} c="#f0c75e" glow={1} position={[Math.cos(a) * 1.86, Math.sin(a) * 1.86, 0.1]} />)}
        </group>
      </Part>
      <Part progressRef={progressRef} at={0.45} from={[0, 0, -3]}>
        <Label lines={['Let’s Build', 'What’s Next']} size={[2.3, 1.2]} position={[0, 0, 0.3]} />
      </Part>
      <group ref={dust}>
        {Array.from({ length: 10 }, (_, i) => (
          <Part key={i} progressRef={progressRef} at={(i % 5) * 0.1} to={[Math.cos(i * 0.63) * 2.6, Math.sin(i * 0.63) * 1.9, 0]} from={[0, 0, -2]} float={0.08}>
            <mesh rotation={[i, i, 0]}><octahedronGeometry args={[i % 3 ? 0.06 : 0.14]} /><Mat c={i % 2 ? GOLD : VIOLET} flatShading /></mesh>
          </Part>
        ))}
      </group>
    </>
  )
}

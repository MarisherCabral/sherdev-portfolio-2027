import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DEEP, GOLD, VIOLET, WHITE, Ball, Box, Label, Mat, Part, ease } from '../kit'

const STEPS = ['Education', 'Internship', 'Freelance experience', 'Personal projects', 'Professional growth']

export default function Ladder({ progressRef, value, onPick }) {
  const all = useRef(null)
  const light = useRef(null)
  useFrame(() => {
    all.current.position.y = -0.35 * (1 - progressRef.current)
    light.current.position.y += (-1.4 + value * 0.7 - light.current.position.y) * 0.08
  })
  return (
    <group ref={all}>
      {[-1.45, 1.45].map((x) => (
        <Part key={x} progressRef={progressRef} to={[x, 0, 0]} from={[0, -3, 0]}>
          <mesh><cylinderGeometry args={[0.1, 0.1, 3.6, 24]} /><Mat c={GOLD} /></mesh>
        </Part>
      ))}
      {STEPS.map((text, i) => (
        <Part key={text} progressRef={progressRef} at={0.1 + i * 0.13} to={[0, -1.4 + i * 0.7, 0]} from={[i % 2 ? 3 : -3, 0, 0]}>
          <group onClick={() => onPick?.(i)}>
            <Box s={[2.9, 0.46, 0.22]} c={i === value ? GOLD : VIOLET} glow={i === value ? 0.3 : 0} />
            <Label lines={[text]} size={[2.6, 0.42]} color={i === value ? DEEP : WHITE} position={[0, 0, 0.13]} />
          </group>
        </Part>
      ))}
      <group ref={light} position={[0, -1.4, 0.1]}>
        {[-1.45, 1.45].map((x) => <Ball key={x} r={0.17} c="#f0c75e" glow={0.9} position={[x, 0, 0]} />)}
      </group>
    </group>
  )
}

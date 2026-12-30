import { DEEP, GOLD, VIOLET, WHITE, Box, Label, Mat, Part, Ring } from '../kit'

const NAMES = [['Understand'], ['Plan'], ['Design'], ['Develop'], ['Test &', 'Improve'], ['Deliver']]
const SPOTS = NAMES.map((_, i) => [Math.sin((i * Math.PI) / 3) * 1.8, Math.cos((i * Math.PI) / 3) * 1.8, 0])

export default function Flow({ progressRef, value }) {
  return (
    <>
      {SPOTS.map((a, i) => {
        const b = SPOTS[(i + 1) % 6]
        const lit = i < value
        return (
          <Part key={i} progressRef={progressRef} at={0.3 + i * 0.05} to={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.2]} from={[0, 0, -2]}>
            <group rotation={[0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]}>
              <Box s={[1.8, lit ? 0.09 : 0.04, 0.05]} c={lit ? GOLD : VIOLET} glow={lit ? 0.7 : 0} />
            </group>
          </Part>
        )
      })}
      {NAMES.map((lines, i) => (
        <Part key={lines[0]} progressRef={progressRef} at={i * 0.08} to={SPOTS[i]} from={[SPOTS[i][0], SPOTS[i][1], -2]}>
          <group scale={i === value ? 1.18 : 1}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.66, 0.66, 0.24, 48]} />
              <Mat c={i === value ? GOLD : i < value ? '#8d6a1c' : VIOLET} glow={i === value ? 0.55 : i < value ? 0.15 : 0} />
            </mesh>
            {i === value && <Ring r={0.76} t={0.025} />}
            <Label lines={lines} size={[1.2, lines.length * 0.32]} color={i === value ? DEEP : WHITE} position={[0, 0, 0.14]} />
          </group>
        </Part>
      ))}
    </>
  )
}

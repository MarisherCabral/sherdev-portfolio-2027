// 3D logo model (turns the logo SVG into a solid 3D object)

'use client'

import { useMemo } from 'react'
import { useLoader } from '@react-three/fiber'
import { Box2, ExtrudeGeometry } from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { LOGO_MODEL } from '@/config/animation'
import { readCssVar } from '@/lib/readCssVar'

const LOGO_FILE = '/logo/sherdev-mark.svg'

const geometryCache = new WeakMap()

function getLogoGeometry(svg) {
  if (geometryCache.has(svg)) return geometryCache.get(svg)

  const shapes = svg.paths.flatMap((path) => path.toShapes())

  const outline = new Box2().setFromPoints(shapes.flatMap((shape) => shape.getPoints()))
  const logoSize = Math.max(outline.max.x - outline.min.x, outline.max.y - outline.min.y)
  const bevel = LOGO_MODEL.bevel * logoSize

  const geometry = new ExtrudeGeometry(shapes, {
    depth: LOGO_MODEL.depth * logoSize,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 3,
  })

  geometry.rotateX(Math.PI)
  geometry.center()
  geometry.scale(1 / logoSize, 1 / logoSize, 1 / logoSize)

  geometryCache.set(svg, geometry)
  return geometry
}

export default function Logo3D({ faceColor, sideColor, ...groupProps }) {
  const svg = useLoader(SVGLoader, LOGO_FILE)
  const geometry = getLogoGeometry(svg)

  const colors = useMemo(
    () => ({
      face: faceColor ?? readCssVar('--color-brand-purple'),
      side: sideColor ?? readCssVar('--color-secondary'),
    }),
    [faceColor, sideColor]
  )

  return (
    <group {...groupProps}>
      <mesh geometry={geometry} dispose={null}>
        <meshStandardMaterial
          attach="material-0"
          color={colors.face}
          roughness={0.35}
          metalness={0.1}
        />
        <meshStandardMaterial
          attach="material-1"
          color={colors.side}
          roughness={0.45}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

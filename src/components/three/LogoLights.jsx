// 3D logo lights (shared by the navbar logo and the travelling logo)

'use client'

import { useMemo } from 'react'
import { readCssVar } from '@/lib/readCssVar'

export default function LogoLights() {
  const accent = useMemo(() => readCssVar('--color-secondary'), [])

  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[2, 3, 5]} intensity={3.2} />
      <directionalLight position={[-4, -1, -3]} intensity={4} color={accent} />
    </>
  )
}

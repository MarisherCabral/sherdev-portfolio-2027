// 3D logo loaders (loads the two 3D logo scenes in the browser only)

'use client'

import dynamic from 'next/dynamic'
import LogoFlat from './LogoFlat'

export const TravellingLogo = dynamic(() => import('./TravellingLogoScene'), {
  ssr: false,
})

export const DragLogo = dynamic(() => import('./DragLogoScene'), {
  ssr: false,
  loading: () => <div className="h-64" />,
})

export const NavLogo = dynamic(() => import('./NavLogoScene'), {
  ssr: false,
  loading: () => <LogoFlat />,
})

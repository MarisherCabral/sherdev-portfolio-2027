// Flat logo image (shown while the 3D navbar logo loads, or if 3D fails)

import Image from 'next/image'

export default function LogoFlat() {
  return (
    <Image
      src="/logo/sherdev-mark.svg"
      alt=""
      width={166}
      height={167}
      unoptimized
      className="size-full object-contain"
    />
  )
}

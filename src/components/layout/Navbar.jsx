// Navbar component

import { navigation } from '@/content/navigation'
import { NavLogo } from '@/components/three/LazyLogoScenes'

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-nav items-center justify-between px-gutter">
      <a
        href="#top"
        aria-label={navigation.homeLabel}
        className="block size-[var(--nav-logo-size)]"
      >
        <NavLogo />
      </a>

      <nav aria-label="Main">
        <ul className="flex gap-3 text-[0.85rem] sm:gap-6 sm:text-base">
          {navigation.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="uppercase sm:type-body transition-colors duration-200 hover:text-secondary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

// Footer

import Link from 'next/link'

import SocialLinks from '@/components/ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-mustard/40 bg-primary-dark px-gutter pt-12 pb-24 text-ink">
      <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo/sherdev-mark.svg" alt="" className="size-14" />
          <p>
            <strong className="type-h3 block">Sher!Dev</strong>
            <span className="text-secondary">Code meets creativity.</span>
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/#about">About</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/resume">Resume</Link>
        </nav>
        <SocialLinks />
      </div>
      <div className="mt-10 flex flex-col items-center gap-2 border-t border-ink/15 pt-6 text-sm md:flex-row md:justify-between">
        <p className="font-bold tracking-[0.3em] text-secondary">PORTFOLIO 2027</p>
        <p>Sher!Dev © 2027 · Marisher Cabral</p>
      </div>
    </footer>
  )
}

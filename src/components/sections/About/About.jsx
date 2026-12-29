// About section

import { about } from '@/content/about'
import Button from '@/components/ui/Button'
import LogoAnchor from '@/components/ui/LogoAnchor'
import Section from '@/components/ui/Section'

export default function About() {
  return (
    <Section id="about" className="min-h-svh bg-page text-fg pt-[clamp(2rem,5vh,3.5rem)] text-center">
      <LogoAnchor name="about" className="mx-auto size-[var(--about-logo-size)]" />

      <div className="mx-auto mt-6 max-w-[60ch] space-y-4">
        {about.lead.map((text) => <p key={text}>{text}</p>)}
        <p className="type-h2 text-head">{about.motto}</p>
      </div>

      <h2 className="type-h1 text-head mt-20">{about.title}</h2>
      <div className="mx-auto mt-6 max-w-[60ch] space-y-4">
        {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>

      <Button href={about.button.href} className="mt-10">{about.button.label}</Button>
    </Section>
  )
}

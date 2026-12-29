// Marquee, strengths, skills, experience, process

import { additionalSkills, certifications, experience, marquee, process, strengths } from '@/content/portfolio'
import Section from '@/components/ui/Section'
import SkillShowcase from '@/components/ui/SkillShowcase'

export default function Profile() {
  const words = [...marquee, ...marquee]
  return (
    <>
      <div aria-hidden="true" className="overflow-hidden bg-mustard py-3 text-primary">
        <div className="marquee flex w-max">
          {[0, 1].map((n) => (
            <p key={n} className="type-h2 flex shrink-0 gap-12 pr-12 whitespace-nowrap">
              {words.map((word, i) => <span key={i}>{word}</span>)}
            </p>
          ))}
        </div>
      </div>

      <Section className="bg-page text-fg">
        <h2 className="type-h1 text-head">What I Bring to the Table</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {strengths.map(([title, text], i) => (
            <li key={title} className="reveal tilt rounded-2xl bg-card p-6">
              <p className="type-h2 text-mustard">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="type-h3 text-head mt-4">{title}</h3>
              <p className="mt-3">{text}</p>
            </li>
          ))}
        </ol>

        <h2 className="type-h1 text-head mt-24">Technologies &amp; Tools</h2>
        <p className="mt-4 max-w-[60ch]">I work with a range of technologies across frontend development, backend programming, database management, and interface design.</p>
        <SkillShowcase />
        <h3 className="type-h3 text-head mt-8">Additional Skills</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {additionalSkills.map((item) => <li key={item} className="chip">{item}</li>)}
        </ul>

        <h2 className="type-h1 text-head mt-24">Experience That Builds More Than Skills</h2>
        <p className="mt-4 max-w-[70ch]">My professional experience has helped me understand how development works beyond the classroom — from collaborating with teams and working with project requirements to improving existing websites and contributing to practical digital solutions.</p>
        <ul className="mt-8 border-l-4 border-mustard">
          {experience.map(([title, text]) => (
            <li key={title} className="reveal pb-8 pl-6">
              <h3 className="type-h3 text-head">{title}</h3>
              <p className="mt-2 max-w-[70ch]">{text}</p>
            </li>
          ))}
        </ul>
        {certifications.length > 0 && (
          <ul className="list-disc pl-5">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        )}

        <p className="mt-24">How I work</p>
        <h2 className="type-h1 text-head mt-2">From Problem to Solution</h2>
        <p className="mt-4 max-w-[60ch]">I believe successful development starts with understanding the people and problems behind every project.</p>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {process.map(([title, text]) => (
            <li key={title} className="reveal border-t-4 border-mustard pt-4">
              <h3 className="type-h3 text-head">{title}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { projects } from '@/content/portfolio'
import CaseDetails from '@/components/ui/CaseDetails'
import Devices from '@/components/ui/Devices'
import ScrollCards from '@/components/ui/ScrollCards'
import Section from '@/components/ui/Section'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export default function Work() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [openSlug, setOpenSlug] = useState(projects[0].slug)
  const [shot, setShot] = useState(0)
  const dialog = useRef(null)

  const shown = projects.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.title} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase()),
  )
  const active = projects.find((p) => p.slug === openSlug)
  const step = (by) => {
    const i = projects.indexOf(active)
    setOpenSlug(projects[(i + by + projects.length) % projects.length].slug)
    setShot(0)
  }

  const turn = (by) => setShot((shot + by + active.images.length) % active.images.length)

  return (
    <Section id="work" className="bg-page text-fg">
      <h2 className="type-h1 text-head">Featured Projects</h2>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className="chip">{c}</button>
        ))}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" aria-label="Search projects" className="field sm:ml-auto sm:w-64" />
      </div>

      <ScrollCards className="mt-8 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug} className="scroll-card rounded-2xl">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => { setOpenSlug(p.slug); setShot(0); dialog.current.showModal() }}
              className={`tilt group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-primary text-left text-ink shadow-xl aspect-[4/3]`}
            >
              <Devices project={p} lazy />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary-dark via-primary-dark/90 to-transparent p-5 pt-16">
                <span className="type-h3 block">{p.title}</span>
                <span className="block text-secondary">{p.featured ? 'Capstone project' : p.stack.slice(0, 3).join(', ')}</span>
              </span>
            </button>
          </li>
        ))}
      </ScrollCards>
      {!shown.length && <p role="status" className="mt-6">No projects match. Try another search or category.</p>}

      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="showcase-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') turn(-1)
          if (e.key === 'ArrowRight') turn(1)
        }}
        className="showcase"
      >
        <div key={active.slug} className="showcase-slide">
          <div className="showcase-gallery">
            <div className="showcase-stage">
              <Devices key={shot} project={active} shot={shot} />
              {active.images.length > 1 && (
                <>
                  <button type="button" aria-label="Previous picture" className="float-button gallery-arrow left-2" onClick={() => turn(-1)}>‹</button>
                  <button type="button" aria-label="Next picture" className="float-button gallery-arrow right-2" onClick={() => turn(1)}>›</button>
                </>
              )}
            </div>
            {active.images.length > 1 && (
              <div className="flex justify-center gap-2 overflow-x-auto p-3">
                {active.images.map((src, i) => (
                  <button key={src} type="button" aria-label={`Show picture ${i + 1}`} aria-pressed={i === shot} onClick={() => setShot(i)} className="thumb">
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="showcase-text" data-lenis-prevent>
            <h3 id="showcase-title" className="type-h2 text-head">{active.title}</h3>
            <p>{active.summary}</p>
            <CaseDetails project={active} />
            <h4>The problem</h4>
            <p>{active.problem}</p>
            <h4>How it solves it</h4>
            <p>{active.solution}</p>
            <h4>Features</h4>
            <ul className="list-disc pl-5">{active.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <ul className="flex flex-wrap gap-2 pt-2">
              {active.stack.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
            <p className="flex flex-wrap gap-5 font-bold underline">
              <Link href={`/work/${active.slug}`}>Project page</Link>
              {active.demo && <a href={active.demo}>Live demo</a>}
              {active.github && <a href={active.github}>GitHub</a>}
            </p>
          </div>
        </div>
        <div className="showcase-bar">
          <button type="button" className="chip" onClick={() => step(-1)}>Previous project</button>
          <button type="button" className="chip" onClick={() => dialog.current.close()}>Close</button>
          <button type="button" className="chip" onClick={() => step(1)}>Next project</button>
        </div>
      </dialog>
    </Section>
  )
}

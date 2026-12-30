import Link from 'next/link'
import { notFound } from 'next/navigation'
import CaseDetails from '@/components/ui/CaseDetails'
import Devices from '@/components/ui/Devices'
import { projects } from '@/content/portfolio'

const find = (slug) => projects.find((p) => p.slug === slug)

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }) {
  const p = find((await params).slug)
  return p ? { title: `${p.title} | SherDev`, description: p.summary } : {}
}

export default async function CaseStudy({ params }) {
  const p = find((await params).slug)
  if (!p) notFound()

  return (
    <main id="top" className="min-h-svh bg-page px-gutter py-section text-fg">
      <article className="mx-auto max-w-[70ch]">
        <Link href="/#work" className="underline">Back to projects</Link>
        <h1 className="type-h1 text-head mt-6">{p.title}</h1>
        <p className="mt-4">{p.summary}</p>
        <div className="mt-8 grid gap-6">
          {p.images.map((src, i) => (
            <div key={src} className="rounded-2xl bg-primary-dark p-4"><Devices project={p} shot={i} lazy /></div>
          ))}
        </div>
        <div className="showcase-text mt-6 px-0!">
          <CaseDetails project={p} />
        </div>
        <h2 className="type-h2 text-head mt-10">The problem</h2>
        <p className="mt-3">{p.problem}</p>
        <h2 className="type-h2 text-head mt-10">How it solves it</h2>
        <p className="mt-3">{p.solution}</p>
        <h2 className="type-h2 text-head mt-10">Features</h2>
        <ul className="mt-3 list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <h2 className="type-h2 text-head mt-10">Technologies</h2>
        <p className="mt-3">{p.stack.join(', ')}</p>
        <p className="mt-8 flex gap-5 underline">
          {p.demo && <a href={p.demo}>Live demo</a>}
          {p.github && <a href={p.github}>GitHub</a>}
        </p>
      </article>
    </main>
  )
}

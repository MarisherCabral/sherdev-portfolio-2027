// Public GitHub repositories (hidden until profile.githubUser is set)

import { profile } from '@/content/portfolio'
import Section from '@/components/ui/Section'

export default async function Repos() {
  if (!profile.githubUser) return null
  const res = await fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=6`, {
    next: { revalidate: 3600 },
  }).catch(() => null)
  if (!res?.ok) return null
  const repos = await res.json()

  return (
    <Section className="bg-page text-fg">
      <h2 className="type-h2 text-head">Recently on GitHub</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {repos.map((r) => (
          <li key={r.id} className="rounded-2xl bg-card p-5">
            <a href={r.html_url} className="font-bold underline">{r.name}</a>
            <p>{r.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

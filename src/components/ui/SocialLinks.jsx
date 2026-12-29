// Social media links as icons

import { siGithub, siInstagram } from 'simple-icons'
import { profile } from '@/content/portfolio'

const LINKEDIN = 'M3 9h4v12H3zM5 3a2.3 2.3 0 110 4.6A2.3 2.3 0 015 3zm5 6h3.8v1.7c.6-1 2-2 4-2 3.2 0 4.2 2 4.2 5.3v7h-4v-6.300c0-1.600-.300-2.800-1.900-2.800-1.700 0-2.100 1.300-2.100 2.900V21h-4z'
const MAIL = 'M2 5h20v14H2zm2.5 2L12 12.500 19.500 7zM4 8.800V17h16V8.800l-8 5.800z'

export default function SocialLinks() {
  const links = [
    ['Email', profile.email && `mailto:${profile.email}`, MAIL],
    ['LinkedIn', profile.linkedin, LINKEDIN],
    ['GitHub', profile.github, siGithub.path],
    ['Instagram', profile.instagram, siInstagram.path],
  ].filter(([, href]) => href)

  return (
    <ul className="mt-6 flex gap-3">
      {links.map(([label, href, path]) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} className="magnetic social">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6"><path d={path} /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

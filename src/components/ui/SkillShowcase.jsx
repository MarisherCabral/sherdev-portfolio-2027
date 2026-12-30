// Skills: pick a category, and the 3D sphere and icon tiles highlight it. Drag the sphere to spin it.

'use client'

import { useEffect, useRef, useState } from 'react'
import {
  siAngular, siBootstrap, siCss, siDart, siExpress, siFigma, siFlutter, siGit, siGithub, siHtml5, siInertia, siJavascript, siLaravel, siMongodb, siMysql, siNodedotjs, siPhp, siPostgresql, siPostman, siPrisma, siReact, siTailwindcss, siTypescript, siVuedotjs,
  siNextdotjs, siNestjs, siPython, siFastapi, siOllama,
} from 'simple-icons'
import { skills } from '@/content/portfolio'
import ScrollCards from './ScrollCards'

const ICONS = {
  HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, TypeScript: siTypescript,
  'Next.js': siNextdotjs, NestJS: siNestjs, Python: siPython, FastAPI: siFastapi, Ollama: siOllama,
  React: siReact, Angular: siAngular, 'Vue.js': siVuedotjs, 'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap, 'Node.js': siNodedotjs, 'Express.js': siExpress, PHP: siPhp,
  Laravel: siLaravel, 'Inertia.js': siInertia, Flutter: siFlutter, Dart: siDart,
  MySQL: siMysql, MongoDB: siMongodb, PostgreSQL: siPostgresql, Prisma: siPrisma,
  Git: siGit, GitHub: siGithub, Figma: siFigma, Postman: siPostman,
}
const ALL = Object.values(skills).flat()

function Icon({ name }) {
  const icon = ICONS[name]
  return (
    <span aria-hidden="true" className="skill-icon">
      {icon ? (
        <svg viewBox="0 0 24 24" fill={`#${icon.hex === 'F7DF1E' ? '8a7a00' : icon.hex}`}><path d={icon.path} /></svg>
      ) : (
        name[0]
      )}
    </span>
  )
}

export default function SkillShowcase() {
  const [group, setGroup] = useState('All')
  const picked = group === 'All' ? ALL : skills[group]
  const sphere = useRef(null)
  const state = useRef({ x: -0.3, y: 0, held: false, lastX: 0, lastY: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    const draw = () => {
      const s = state.current
      if (!s.held && !reduced) s.y += 0.003
      const radius = sphere.current.clientWidth * 0.41
      sphere.current.querySelectorAll('[data-node]').forEach((el, i, all) => {
        const h = 1 - (2 * (i + 0.5)) / all.length
        const ring = Math.sqrt(1 - h * h)
        const angle = i * 2.39996 + s.y
        const x = Math.cos(angle) * ring
        const depth = Math.sin(angle) * ring
        const y = h * Math.cos(s.x) - depth * Math.sin(s.x)
        const z = h * Math.sin(s.x) + depth * Math.cos(s.x)
        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.8 + z * 0.3})`
        el.style.zIndex = Math.round((z + 1) * 10) + 1
        el.style.opacity = el.dataset.dim ? 0.15 : 0.75 + z * 0.25
      })
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  const release = () => (state.current.held = false)

  return (
    <div className="mt-8 overflow-x-clip">
      <div className="flex flex-wrap gap-2">
        {['All', ...Object.keys(skills)].map((name) => (
          <button key={name} type="button" aria-pressed={name === group} onClick={() => setGroup(name)} className="chip">{name}</button>
        ))}
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
        <div
          ref={sphere}
          aria-hidden="true"
          onPointerDown={(e) => {
            Object.assign(state.current, { held: true, lastX: e.clientX, lastY: e.clientY })
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const s = state.current
            if (!s.held) return
            s.y -= (e.clientX - s.lastX) * 0.008
            s.x += (e.clientY - s.lastY) * 0.008
            s.lastX = e.clientX
            s.lastY = e.clientY
          }}
          onPointerUp={release}
          onPointerCancel={release}
          className="skill-sphere"
        >
          <span className="skill-ring" />
          <span className="skill-ring skill-ring-2" />
          <img src="/logo/sherdev-mark.svg" alt="" draggable="false" className="skill-core" />
          {ALL.map((name) => (
            <span key={name} data-node data-dim={picked.includes(name) ? undefined : true} title={name} className="skill-node">
              <Icon name={name} />
            </span>
          ))}
        </div>

        <ScrollCards scatter className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {picked.map((name) => (
            <li key={`${group}-${name}`} className="skill-tile scroll-card">
              <Icon name={name} />
              <span>{name}</span>
            </li>
          ))}
        </ScrollCards>
      </div>
    </div>
  )
}

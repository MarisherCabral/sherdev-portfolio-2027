// Pop-up assistant. No AI service or key: it matches keywords and answers from portfolio.js

'use client'

import { useEffect, useRef, useState } from 'react'
import { about } from '@/content/about'
import { experience, profile, projects, skills } from '@/content/portfolio'

const has = (text, words) => new RegExp(`\\b(${words})\\b`, 'i').test(text)

function reply(question) {
  const q = question.toLowerCase()
  const project = projects.find((p) => q.includes(p.title.toLowerCase()) || q.includes(p.slug))
  if (project) return `${project.title}: ${project.summary} Built with ${project.stack.join(', ')}.`
  const skill = Object.values(skills).flat().find((s) => has(q, s.toLowerCase().replace(/[.+]/g, '\\$&')))
  if (skill) {
    const used = projects.filter((p) => p.stack.includes(skill)).map((p) => p.title)
    return used.length ? `Yes, Marisher lists ${skill}. Used in ${used.join(', ')}.` : `Yes, ${skill} is one of Marisher’s listed skills.`
  }
  if (has(q, 'capstone')) return reply('affordaflow')
  if (has(q, 'experience|intern|internship|freelance')) return experience.map(([title, text]) => `${title}: ${text}`).join(' ')
  if (has(q, 'projects?|work|portfolio|gawa')) return `Projects: ${projects.map((p) => p.title).join(', ')}. Ask me about any of them.`
  if (has(q, 'skills?|stack|tech|tools?|languages?')) return Object.entries(skills).map(([group, items]) => `${group}: ${items.join(', ')}.`).join(' ')
  if (has(q, 'contact|email|hire|reach|linkedin|message')) return `Email ${profile.email}, or use the contact form. LinkedIn: ${profile.linkedin}`
  if (has(q, 'github|code|repo')) return `GitHub: ${profile.github}`
  if (has(q, 'resume|cv')) return `Ask for it at ${profile.email}.`
  if (has(q, 'who|about|marisher|sher')) return about.paragraphs[0]
  if (has(q, 'hi|hello|hey|kumusta')) return 'Hi! Ask me about Marisher’s projects, skills or how to get in touch.'
  return `I can only answer about projects, skills and contact details. For anything else, email ${profile.email}.`
}

const starters = ['Show projects', 'What skills?', 'How to contact?']

// Follow-up buttons that fit the last question
function next(question) {
  const answer = reply(question)
  if (answer.startsWith('Projects:')) return projects.slice(0, 3).map((p) => p.title)
  if (projects.some((p) => answer.startsWith(`${p.title}:`))) return ['Show projects', 'What skills?', 'How to contact?']
  return starters
}

// Turns web addresses and emails into links
function linked(text) {
  return text.split(/(https?:\/\/\S+|[\w.-]+@[\w-]+(?:\.[a-z]+)+)/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part.startsWith('http') ? part : `mailto:${part}`} className="font-bold underline">{part}</a>
    ) : (
      part
    ),
  )
}

export default function ChatPop() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! I’m Sher’s portfolio assistant. What would you like to know?' }])
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [suggestions, setSuggestions] = useState(starters)
  const log = useRef(null)
  const timer = useRef(null)
  const input = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (open) input.current.focus()
  }, [open])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, typing, open])

  function ask(question) {
    if (!question.trim() || typing) return
    setMessages((m) => [...m, { from: 'you', text: question }])
    setText('')
    setTyping(true)
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: reply(question) }])
      setSuggestions(next(question))
      setTyping(false)
    }, 600)
  }

  return (
    <div className="fixed bottom-4 left-4 z-50" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div role="dialog" aria-label="Portfolio assistant" data-lenis-prevent className="chat-panel">
          <div className="flex items-center gap-3 bg-primary px-4 py-3 text-ink">
            <img src="/logo/sherdev-mark.svg" alt="" className="size-9 rounded-full bg-ink p-1.5" />
            <p className="flex-1 leading-tight">
              <strong className="block">Sher AI</strong>
              <span className="text-secondary">Ask about my work</span>
            </p>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} className="cursor-pointer px-2 text-2xl">×</button>
          </div>
          <div ref={log} role="log" className="flex max-h-[40svh] flex-col gap-2 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <p key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 wrap-anywhere ${m.from === 'you' ? 'self-end bg-mustard text-primary' : 'self-start bg-page'}`}>{linked(m.text)}</p>
            ))}
            {typing && (
              <p aria-label="Typing" className="chat-dots self-start rounded-2xl bg-page px-3 py-2"><span /><span /><span /></p>
            )}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pt-1">
            {suggestions.map((s) => <button key={s} type="button" className="chip" onClick={() => ask(s)}>{s}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(text) }} className="flex gap-2 p-4">
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" placeholder="Ask a question" className="field min-w-0 flex-1" />
            <button type="submit" className="float-button">Send</button>
          </form>
        </div>
      )}
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="float-button">
        {open ? 'Close chat' : 'Ask Sher AI'}
      </button>
    </div>
  )
}

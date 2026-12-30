// Pop-up assistant. No AI service or key: it matches keywords and answers from portfolio.js

'use client'

import { useEffect, useRef, useState } from 'react'
import { about } from '@/content/about'
import { experience, profile, projects, skills } from '@/content/portfolio'

const has = (text, words) => new RegExp(`\\b(${words})\\b`, 'i').test(text)

function reply(question) {
  const q = question.toLowerCase()

  // Never joked about
  if (has(q, 'racis[mt]|race|lahi|weight|fat|mataba|taba|payat|skinny|diet|homophobi[ac]|gay|bakla|lesbian|tomboy|lgbtq?'))
    return 'Serious moment: I don’t joke about race, weight, or sexuality. Respect, always. Want to ask about my projects instead?'

  if (has(q, 'talents?|cook(ing|s)?|luto'))
    return 'My talent outside code is cooking! I can handle a recipe and a bug, though the recipe usually tastes better. 🍳'
  if (has(q, 'fun fact|secret|qa|testing'))
    return 'Fun fact: I can’t turn off my QA brain when using everyday apps. I accidentally spot misaligned buttons, weird edge cases, or broken layouts on restaurant menus and booking sites. Friends actually ask me to test-run things before they submit forms. 🔍'
  if (has(q, 'coffee|tea|kape|food|pagkain|snacks?|fuel|kain')) return 'Coffee + food, huhu. No coffee, no code. No snacks, no commits. ☕🍜'
  if (has(q, 'hobby|hobbies|free time|bored|outside|shows|watch(ing)?|netflix|sleep|tulog'))
    return 'Watching shows, eating, and sleeping, haha. Very productive, especially the sleeping part. 😴'
  if (has(q, 'bugs?|errors?|hardest|challenge|struggle|mahirap'))
    return 'CineBook, my cinema booking system. It really tested my patience. We had so many “moments”, but I finished it anyway. 🎬😅'
  if (has(q, 'proud|proudest|favou?rite|best|paborito'))
    return 'Right now? My capstone, AffordaFlow, and ClariFlow, because I implemented AI in ClariFlow. Proud dev moment! ✨'
  if (has(q, 'why|hire you|hire her|bakit'))
    return 'Aside from writing clean code, I bring great playlist recommendations, zero ego during code reviews, and a habit of documenting my work so nobody has to play detective six months later. 🎧'
  if (has(q, 'available|availability|start|kailan|remote|on-?site|intern(ship)?|full[- ]?time|freelance|work setup|job'))
    return `I’m open to full-time, internship, or freelance work, remote or on-site, starting 2027. Email me: ${profile.email}`

  const project = projects.find((p) => q.includes(p.title.toLowerCase()) || q.includes(p.slug))
  if (project) return `${project.title}: ${project.summary} Built with ${project.stack.join(', ')}.`
  const skill = Object.values(skills).flat().find((s) => has(q, s.toLowerCase().replace(/[.+]/g, '\\$&')))
  if (skill) {
    const used = projects.filter((p) => p.stack.includes(skill)).map((p) => p.title)
    return used.length ? `Yes, I know ${skill}! I used it in ${used.join(', ')}.` : `Yes, ${skill} is in my skill set! 💪`
  }
  if (has(q, 'capstone')) return reply('affordaflow')
  if (has(q, 'experience|experiences')) return experience.map(([title, text]) => `${title}: ${text}`).join(' ')
  if (has(q, 'projects?|work|portfolio|gawa')) return `Projects: ${projects.map((p) => p.title).join(', ')}. Pick one and I’ll spill the details! 👀`
  if (has(q, 'skills?|stack|tech|tools?|languages?')) return Object.entries(skills).map(([group, items]) => `${group}: ${items.join(', ')}.`).join(' ')
  if (has(q, 'contact|email|hire|reach|linkedin|message')) return `Let’s go! Email me at ${profile.email}, or use the contact form. LinkedIn: ${profile.linkedin}`
  if (has(q, 'github|code|repo')) return `Take a peek at my GitHub: ${profile.github}`
  if (has(q, 'resume|cv')) return profile.resume ? `View and download it here: ${window.location.origin}/resume 📄` : `Email me for my resume: ${profile.email} 📄`
  if (has(q, 'who|about|marisher|sher|intro'))
    return 'I’m Marisher, a.k.a. Sher: a full-stack developer and UI/UX designer powered by coffee, food, and “wait, it works?!” 😂'
  if (has(q, 'hi|hello|hey|kumusta|musta')) return 'Hi! 👋 Ask me about my projects, skills, hiring… or whether I’ve had coffee yet.'
  if (has(q, 'thanks|thank you|salamat')) return 'You’re welcome! Come back soon, or better yet, hire me. 😄'
  return `Oops, I don’t have an answer for that one yet. 😅 Try asking about my projects or skills, or email me at ${profile.email}.`
}

const starters = ['Who is Sher?', 'Show projects', 'Why hire you?', 'Fun fact', 'Hidden talent?']

// Follow-up buttons that fit the last question
function next(question) {
  const answer = reply(question)
  if (answer.startsWith('Projects:')) return projects.slice(0, 3).map((p) => p.title)
  if (projects.some((p) => answer.startsWith(`${p.title}:`))) return ['Show projects', 'Hardest bug?', 'How to contact?']
  return ['Show projects', 'Coffee or tea?', 'When can you start?', 'How to contact?']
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
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hi! 👋 I’m Sher AI, a mini version of Marisher (less coffee, same stories). What do you want to know?' }])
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
              <span className="text-secondary">Ask me anything about my work</span>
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

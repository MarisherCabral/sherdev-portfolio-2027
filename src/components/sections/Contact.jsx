'use client'

import { useState } from 'react'
import { profile } from '@/content/portfolio'
import { DragLogo } from '@/components/three/LazyLogoScenes'
import SocialLinks from '@/components/ui/SocialLinks'
import PullUp from '@/components/ui/PullUp'
import Section from '@/components/ui/Section'

export default function Contact({ hasResume }) {
  const [status, setStatus] = useState('')

  async function send(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (!profile.formEndpoint) {
      if (!profile.email) return setStatus('The form is not set up yet.')
      const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`
      window.location.href = `mailto:${profile.email}?subject=Portfolio inquiry&body=${encodeURIComponent(body)}`
      return setStatus('Opening your email app.')
    }
    setStatus('Sending…')
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      form.reset()
      setStatus('Message sent.')
    } catch {
      setStatus('Could not send. Please try again or email me.')
    }
  }

  return (
    <PullUp>
      <Section id="contact" className="bg-primary text-ink">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="type-h1">Let’s Build What’s Next.</h2>
            <p className="mt-6">I’m always open to opportunities where I can contribute my skills, learn from experienced professionals, and help build meaningful digital products.</p>
            <p className="mt-4">Whether you’re looking for a developer for your next project, a potential team member, or someone to collaborate with, I’d be happy to connect.</p>
            <p className="mt-4 text-secondary">Have an opportunity in mind? Let’s talk.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact-form" className="rounded-button bg-secondary px-6 py-3 font-bold text-primary">Contact Me</a>
              {hasResume && <a href="/resume" className="rounded-button border border-ink px-6 py-3 font-bold">View Resume</a>}
            </div>
            <SocialLinks />
            <DragLogo />
          </div>
          <form id="contact-form" onSubmit={send} className="grid gap-4">
            <label>Name<input name="name" required autoComplete="name" className="field mt-1 w-full" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" className="field mt-1 w-full" /></label>
            <label>Message<textarea name="message" required minLength={10} rows={5} className="field mt-1 w-full" /></label>
            <button type="submit" className="type-label rounded-button bg-secondary px-6 py-3 text-primary">Send message</button>
            <p role="status">{status}</p>
          </form>
        </div>
      </Section>
    </PullUp>
  )
}

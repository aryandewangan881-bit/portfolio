import React, { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/profile'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be blocked in some browser contexts
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${name || 'your portfolio'}`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Get in touch</h2>
          <span className="section-meta">{profile.location}</span>
        </div>

        <div className="contact-layout">
          <div>
            <p className="contact-blurb">
              If you&apos;re hiring for a Software Developer role or want to talk through a backend or
              full-stack project, email is the fastest way to reach me.
            </p>

            <div className="contact-links">
              <div className="contact-row">
                <span className="contact-key">Email</span>
                <a href={`mailto:${profile.email}`} className="contact-val">
                  {profile.email}
                </a>
                <button type="button" className="copy-btn" onClick={copyEmail}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-row">
                <span className="contact-key">GitHub</span>
                <a
                  href={profile.githubRepos}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-val"
                >
                  github.com/aryandewangan881-bit
                </a>
                <ArrowUpRight size={14} style={{ color: 'var(--ink-faint)' }} />
              </div>

              <div className="contact-row">
                <span className="contact-key">LinkedIn</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-val"
                >
                  linkedin.com/in/aryan-dewangan-b3ba7735a
                </a>
                <ArrowUpRight size={14} style={{ color: 'var(--ink-faint)' }} />
              </div>

              <div className="contact-row">
                <span className="contact-key">Resume</span>
                <a
                  href={profile.resumeUrl}
                  download="Aryan_Dewangan_Resume.pdf"
                  className="contact-val"
                >
                  Aryan_Dewangan_Resume.pdf
                </a>
                <ArrowUpRight size={14} style={{ color: 'var(--ink-faint)' }} />
              </div>
            </div>

            <p className="small-note">
              My phone number is listed inside the PDF resume instead of publicly on this page.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="What would you like to talk about?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-solid">
              Send via email app
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

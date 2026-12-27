import React from 'react'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <p className="hero-kicker">{profile.statusLine}</p>

        <h1 className="hero-title">
          Hi, I&apos;m <em>{profile.name}</em>.
        </h1>

        <p className="hero-lead">{profile.introLead}</p>
        <p className="hero-sub">{profile.introSub}</p>

        <div className="hero-actions">
          <a href="#work" className="btn-solid">
            See my work
            <ArrowDownRight size={16} />
          </a>
          <a
            href={profile.resumeUrl}
            download="Aryan_Dewangan_Resume.pdf"
            className="text-link"
          >
            <Download size={15} />
            Download resume (PDF)
          </a>
          <a
            href={profile.githubRepos}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            GitHub
            <ArrowUpRight size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="hero-facts">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <div className="fact-label">{fact.label}</div>
              <div className="fact-value">{fact.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

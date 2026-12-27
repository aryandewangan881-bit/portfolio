import React from 'react'
import { education, profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">About &amp; education</h2>
        </div>

        <div className="two-col">
          <div className="prose">
            {profile.aboutParagraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <p className="topic-line">
              <strong style={{ color: 'var(--ink)' }}>Core focus:</strong>{' '}
              {profile.coreTopics.join(' · ')}
            </p>
          </div>

          <div className="edu-list">
            {education.map((item) => (
              <article key={item.degree} className="edu-entry">
                <div className="edu-top">
                  <span>{item.period}</span>
                  <span>{item.grade}</span>
                </div>
                <h3 className="edu-degree">{item.degree}</h3>
                <p className="edu-school">{item.school}</p>
                <p className="edu-note">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

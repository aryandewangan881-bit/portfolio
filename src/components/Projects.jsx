import React, { useEffect, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/profile'

const filters = ['All', 'Full-Stack & AI', 'Backend', 'Frontend', 'Python / Game']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Selected projects</h2>
          <span className="section-meta">{visible.length} shown</span>
        </div>

        <div className="tab-row" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={`tab-btn ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div>
          {visible.map((project) => (
            <article key={project.id} className="project-row">
              <div className="project-num">{project.index}</div>

              <div>
                <h3 className="project-heading">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <p className="project-stack">{project.stack.join(' · ')}</p>
              </div>

              <div className="project-side">
                <div className="project-kind">
                  <div>{project.kind}</div>
                  <div>{project.period}</div>
                </div>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Live demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      GitHub
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setSelected(project)}
                  >
                    Read notes
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-notes-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div className="modal-sheet">
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelected(null)}
              aria-label="Close project notes"
            >
              <X size={16} />
            </button>

            <p className="section-meta" style={{ marginBottom: '0.4rem' }}>
              {selected.index} · {selected.kind} · {selected.period}
            </p>
            <h3
              id="project-notes-title"
              className="project-heading"
              style={{ paddingRight: '2.5rem' }}
            >
              {selected.title}
            </h3>
            <p className="project-summary" style={{ marginBottom: '1.15rem' }}>
              {selected.summary}
            </p>

            {selected.services && (
              <>
                <div className="fact-label" style={{ marginTop: '1rem' }}>
                  Services
                </div>
                <div className="service-list">
                  {selected.services.map((svc) => (
                    <span key={svc} className="service-chip">
                      {svc}
                    </span>
                  ))}
                </div>
              </>
            )}

            <div className="fact-label" style={{ marginBottom: '0.4rem' }}>
              What I worked on
            </div>
            <ul className="project-points" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
              {selected.details.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>

            <p className="project-stack" style={{ marginBottom: '1.5rem' }}>
              {selected.stack.join(' · ')}
            </p>

            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid"
                >
                  Open live app
                  <ArrowUpRight size={15} />
                </a>
              )}
              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={selected.liveUrl ? 'text-link' : 'btn-solid'}
                >
                  Open repository
                  <ArrowUpRight size={15} />
                </a>
              )}
              <button
                type="button"
                className="text-link"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

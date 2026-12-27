import React from 'react'
import { skillRows } from '../data/profile'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Tools &amp; technologies</h2>
          <span className="section-meta">What I reach for day to day</span>
        </div>

        <div className="skills-table">
          {skillRows.map((row) => (
            <div key={row.group} className="skill-row">
              <div className="skill-group">{row.group}</div>
              <div className="skill-items">{row.items}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

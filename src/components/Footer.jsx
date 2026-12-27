import React from 'react'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="footer-links">
          <a href={profile.githubRepos} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

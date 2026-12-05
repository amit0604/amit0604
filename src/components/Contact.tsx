import { useRef } from 'react'
import { profile } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  return (
    <section className="section shell" id="contact" ref={ref} aria-labelledby="contact-title">
      <h2 className="kicker reveal" id="contact-title">
        Contact
      </h2>

      <article className="contact-card reveal">
        <div className="contact-card-media">
          <img
            src={`${import.meta.env.BASE_URL}ams-card.jpg`}
            alt="AMS / Technology — DevOps, Network Engineering, AI Architecture. Make it work."
          />
        </div>
        <div className="contact-card-body">
          <p className="contact-eyebrow">AMS / Technology</p>
          <h3>{profile.name}</h3>
          <p className="contact-role">{profile.role}</p>
          <p className="contact-availability">{profile.availability}</p>
          <p className="contact-note">
            Always happy to talk infrastructure, air gaps, and self-hosted AI.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </article>
    </section>
  )
}

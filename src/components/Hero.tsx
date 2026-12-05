import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { profile, skillGroups } from '../data/content'

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
      })
    },
    { scope: ref },
  )

  return (
    <section className="hero shell" id="top" ref={ref} aria-label="Introduction">
      <div className="hero-grid">
        <div>
          <p className="availability hero-reveal">
            <i aria-hidden="true" />
            {profile.role}
          </p>
          <h1 className="hero-reveal">{profile.name}</h1>
          <p className="hero-motto hero-reveal">
            — Security by design. Privacy by default.
          </p>
          <ul className="hero-links hero-reveal">
            <li>
              <a href="#work">Work</a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <aside className="hero-aside hero-reveal" aria-label="Skills">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <strong>{group.label}</strong>
              <span>{group.items}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}

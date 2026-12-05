import { lazy, Suspense, useRef } from 'react'
import { about, education, experience } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

const HeroScene = lazy(() =>
  import('./HeroScene').then((module) => ({ default: module.HeroScene })),
)

export function About() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref)

  return (
    <section className="section shell" id="about" ref={ref} aria-labelledby="about-title">
      <h2 className="kicker reveal" id="about-title">
        About
      </h2>

      <div className="about-layout reveal">
        <div className="about-portrait">
          <div className="about-scene" aria-hidden="true">
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}avatar.png`}
            alt="Stylized portrait of Amit Meir Shoval"
          />
        </div>

        <div className="about-copy">
          <p>{about.lead}</p>
          <p>{about.story}</p>
        </div>
      </div>

      <div className="about-split reveal">
        <div className="meta-block">
          <h3>Experience</h3>
          <ul className="timeline">
            {experience.map((job) => (
              <li key={job.title}>
                <strong>{job.title}</strong>
                <div className="when">{job.period}</div>
                <p>{job.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="meta-block">
          <h3>Education</h3>
          <ul className="timeline">
            {education.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <div className="when">
                  {item.place} · {item.period}
                </div>
              </li>
            ))}
          </ul>
          <p className="edu-languages">
            <strong>Languages</strong>
            {about.languages.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  )
}

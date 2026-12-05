import { useEffect, useRef } from 'react'
import { practice } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Practice() {
  const ref = useRef<HTMLElement>(null)
  const flowRef = useRef<HTMLOListElement>(null)
  useScrollReveal(ref, '.reveal')

  useEffect(() => {
    const root = ref.current
    const flow = flowRef.current
    if (!root || !flow) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flow.classList.add('is-active')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) flow.classList.add('is-active')
      },
      { threshold: 0.35 },
    )

    observer.observe(flow)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section shell practice" id="practice" ref={ref} aria-labelledby="practice-title">
      <h2 className="kicker reveal" id="practice-title">
        {practice.title}
      </h2>

      <p className="practice-lede reveal">{practice.lede}</p>

      <div className="practice-analyze reveal" role="note">
        <span className="practice-analyze-label">Analyze</span>
        <p>{practice.analyze}</p>
      </div>

      <ol className="solution-flow" ref={flowRef} aria-label="Solution workflow">
        {practice.workflow.map((step, index) => (
          <li
            key={step.num}
            className="solution-step"
            style={{ ['--step-i' as string]: String(index) }}
          >
            <div className="solution-step-index">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            {index < practice.workflow.length - 1 ? (
              <span className="solution-connector" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>

      <div className="t-canvas reveal" aria-label="T-shaped professional profile">
        <div className="t-canvas-head">
          <h3>T-shaped professional</h3>
          <p>
            Broad IT fluency across infrastructure, networking, security, software, and AI — with deep
            ownership where closed networks and air-gapped systems live.
          </p>
        </div>

        <div className="t-shape" aria-hidden="false">
          <div className="t-bar">
            <span className="t-label">{practice.tShape.breadthLabel}</span>
            <ul className="t-chips">
              {practice.tShape.breadth.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="t-stem">
            <span className="t-label">{practice.tShape.depthLabel}</span>
            <p>{practice.tShape.depth}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

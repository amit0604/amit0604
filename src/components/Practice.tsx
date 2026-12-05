import { useRef } from 'react'
import { practice } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Practice() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref, '.reveal')

  return (
    <section className="section practice" id="practice" ref={ref} aria-labelledby="practice-title">
      <div className="shell">
        <h2 className="kicker reveal" id="practice-title">
          {practice.title}
        </h2>
        <p className="practice-lede reveal">{practice.lede}</p>

        <div className="practice-analyze reveal" role="note">
          <span className="practice-analyze-label">Analyze</span>
          <p>{practice.analyze}</p>
        </div>
      </div>

      <div className="method-rail reveal">
        <ol className="method-stack" aria-label="Solution workflow">
          {practice.workflow.map((step, index) => (
            <li key={step.num} className="method-card" style={{ zIndex: index + 1 }}>
              <article className="method-media">
                <span className="method-num" aria-hidden="true">
                  {step.num}
                </span>
                <p className="method-copy">{step.body}</p>
                <span className="method-tag">
                  <span>{step.title}</span>
                </span>
                <i className="curve curve-a" aria-hidden="true" />
                <i className="curve curve-b" aria-hidden="true" />
                <i className="curve curve-c" aria-hidden="true" />
                <i className="curve curve-d" aria-hidden="true" />
              </article>
            </li>
          ))}
        </ol>
      </div>

      <div className="shell">
        <div className="t-canvas reveal" aria-label="T-shaped professional profile">
          <div className="t-canvas-head">
            <h3>T-shaped professional</h3>
            <p>
              Broad IT fluency across infrastructure, networking, security, software, and AI — with deep
              ownership where closed networks and air-gapped systems live.
            </p>
          </div>

          <div className="t-shape">
            <div className="t-bar">
              <span className="t-label">{practice.tShape.breadthLabel}</span>
              <ul className="t-chips">
                {practice.tShape.breadth.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="t-joint" aria-hidden="true" />

            <div className="t-stem">
              <span className="t-label">{practice.tShape.depthLabel}</span>
              <p className="t-stem-title">{practice.tShape.depthTitle}</p>
              <ul className="t-depth-list">
                {practice.tShape.depth.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

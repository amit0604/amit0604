import { useRef } from 'react'
import { processSteps } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Process() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref, '.reveal')

  return (
    <section className="section" id="process" ref={ref} aria-labelledby="process-title">
      <div className="shell">
        <h2 className="kicker reveal" id="process-title">
          Methodology
        </h2>
      </div>

      <div className="method-rail reveal">
        <ol className="method-stack">
          {processSteps.map((step, index) => (
            <li
              key={step.num}
              className="method-card"
              style={{ zIndex: index + 1 }}
            >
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
    </section>
  )
}

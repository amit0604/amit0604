import { useRef } from 'react'
import { personalCanvas } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* Desktop puzzle order: 3×3 left→right, top→bottom */
const ORDER = [
  'partners',
  'activities',
  'value',
  'resources',
  'relationships',
  'channels',
  'segments',
  'costs',
  'revenue',
] as const

export function PersonalCanvas() {
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref, '.reveal')

  const byId = new Map(personalCanvas.blocks.map((block) => [block.id, block]))

  return (
    <section
      className="section shell personal-canvas"
      id="canvas"
      ref={ref}
      aria-labelledby="canvas-title"
    >
      <h2 className="kicker reveal" id="canvas-title">
        {personalCanvas.title}
      </h2>
      <p className="canvas-lede reveal">{personalCanvas.lede}</p>

      <div className="bmc reveal" aria-label="Personal business model canvas">
        {ORDER.map((id) => {
          const block = byId.get(id)
          if (!block) return null
          return (
            <article key={block.id} className={`bmc-cell bmc-${block.id}`}>
              <h3>{block.label}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

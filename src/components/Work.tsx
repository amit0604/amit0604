import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const [paused, setPaused] = useState(false)

  const loop = useMemo(() => [...projects, ...projects], [])

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.work-head > *', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
      })
    },
    { scope: sectionRef },
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const startLoop = () => {
      tweenRef.current?.kill()
      const firstSet = Array.from(track.children).slice(0, projects.length) as HTMLElement[]
      if (!firstSet.length) return

      const styles = getComputedStyle(track)
      const gap = Number.parseFloat(styles.columnGap || styles.gap || '20') || 20
      const segment =
        firstSet.reduce((sum, card) => sum + card.offsetWidth, 0) + gap * projects.length

      gsap.set(track, { x: 0 })
      tweenRef.current = gsap.to(track, {
        x: -segment,
        duration: Math.max(18, projects.length * 5),
        ease: 'none',
        repeat: -1,
      })

      if (paused) tweenRef.current.pause()
    }

    startLoop()
    window.addEventListener('resize', startLoop)
    return () => {
      window.removeEventListener('resize', startLoop)
      tweenRef.current?.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart only on mount/resize; pause handled below
  }, [])

  useEffect(() => {
    const tween = tweenRef.current
    if (!tween) return
    if (paused) tween.pause()
    else tween.resume()
  }, [paused])

  return (
    <section className="section work-section" id="work" ref={sectionRef} aria-labelledby="work-title">
      <div className="shell work-head">
        <div>
          <h2 className="kicker" id="work-title">
            Work
          </h2>
          <p className="section-lead">
            An infinite loop of selected projects. Hover or focus to pause — click to open.
          </p>
        </div>
        <button
          type="button"
          className="text-btn work-toggle"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <div
        className="work-rail"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="work-track" ref={trackRef}>
          {loop.map((project, index) => {
            const duplicate = index >= projects.length
            return (
              <a
                key={`${project.id}-${index}`}
                className="work-card"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={duplicate ? -1 : 0}
                aria-hidden={duplicate}
              >
                <div className="work-card-top">
                  <span className="work-card-index">
                    {String((index % projects.length) + 1).padStart(2, '0')}
                  </span>
                  <h3>{project.name}</h3>
                </div>
                <p>
                  <strong>Problem.</strong> {project.problem}
                </p>
                <p>
                  <strong>Outcome.</strong> {project.outcome}
                </p>
                <div className="tags">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span key={`${tech}-${index}`}>{tech}</span>
                  ))}
                </div>
                <span className="work-card-cta">View on GitHub →</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

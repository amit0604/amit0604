import { useEffect, type RefObject } from 'react'

/**
 * Intersection Observer scroll animations
 * (fade + rise + deblur, with stagger) — inspired by common scroll-reveal patterns.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  selector = '.reveal',
) {
  useEffect(() => {
    const root = scope.current
    if (!root) return

    const nodes = Array.from(root.querySelectorAll<HTMLElement>(selector))
    if (!nodes.length) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    nodes.forEach((node, index) => {
      node.style.setProperty('--reveal-delay', `${Math.min(index * 90, 360)}ms`)
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [scope, selector])
}

import { ReactLenis } from 'lenis/react'
import type { PropsWithChildren } from 'react'

export function SmoothScroll({ children }: PropsWithChildren) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduce) return children

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}

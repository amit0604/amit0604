import { useEffect, useRef } from 'react'
import { useThemeContext } from '../hooks/useThemeContext'

function palette(theme: 'dark' | 'light') {
  if (theme === 'light') {
    return {
      major: 'rgba(122, 113, 100, 0.16)',
      minor: 'rgba(122, 113, 100, 0.08)',
    }
  }
  return {
    major: 'rgba(196, 180, 154, 0.14)',
    minor: 'rgba(196, 180, 154, 0.06)',
  }
}

export function NetworkField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useThemeContext()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let running = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Base mesh spacing — interaction can hook into these later
    const minorStep = 48
    const majorEvery = 4

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = Math.max(window.innerHeight, document.documentElement.scrollHeight)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawGrid = (offset = 0) => {
      const colors = palette(theme)
      ctx.clearRect(0, 0, width, height)

      const drift = reduced ? 0 : offset % minorStep

      for (let x = -minorStep + drift; x <= width + minorStep; x += minorStep) {
        const index = Math.round((x - drift) / minorStep)
        const major = index % majorEvery === 0
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.strokeStyle = major ? colors.major : colors.minor
        ctx.lineWidth = major ? 1 : 0.7
        ctx.stroke()
      }

      for (let y = -minorStep + drift; y <= height + minorStep; y += minorStep) {
        const index = Math.round((y - drift) / minorStep)
        const major = index % majorEvery === 0
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.strokeStyle = major ? colors.major : colors.minor
        ctx.lineWidth = major ? 1 : 0.7
        ctx.stroke()
      }
    }

    const tick = (time: number) => {
      if (!running) return
      // Very slow drift so the mesh feels alive without grabbing attention
      const offset = reduced ? 0 : time * 0.008
      drawGrid(offset)
      frame = window.requestAnimationFrame(tick)
    }

    resize()
    frame = window.requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', resize, { passive: true })

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', resize)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="network-field" aria-hidden="true" />
}

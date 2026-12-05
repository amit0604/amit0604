import { useEffect, useRef } from 'react'
import { useThemeContext } from '../hooks/useThemeContext'

const MINOR_STEP = 48
const MAJOR_EVERY = 4
const INFLUENCE = 160

function palette(theme: 'dark' | 'light') {
  if (theme === 'light') {
    return {
      major: 'rgba(122, 113, 100, 0.16)',
      minor: 'rgba(122, 113, 100, 0.08)',
      hot: 'rgba(90, 82, 72, 0.72)',
      packet: 'rgba(90, 82, 72, 0.85)',
      glow: 'rgba(122, 113, 100, 0.14)',
    }
  }
  return {
    major: 'rgba(196, 180, 154, 0.14)',
    minor: 'rgba(196, 180, 154, 0.06)',
    hot: 'rgba(236, 232, 225, 0.55)',
    packet: 'rgba(236, 232, 225, 0.8)',
    glow: 'rgba(196, 180, 154, 0.12)',
  }
}

function snap(value: number, origin: number, step: number) {
  return origin + Math.round((value - origin) / step) * step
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

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false }
    const packets = [
      { axis: 'x' as const, t: 0.2, speed: 0.55, sign: 1 as 1 | -1 },
      { axis: 'y' as const, t: 0.65, speed: 0.4, sign: -1 as 1 | -1 },
      { axis: 'x' as const, t: 0.8, speed: 0.35, sign: -1 as 1 | -1 },
      { axis: 'y' as const, t: 0.15, speed: 0.5, sign: 1 as 1 | -1 },
    ]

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

    const onMove = (event: PointerEvent) => {
      pointer.tx = event.clientX
      pointer.ty = event.clientY + window.scrollY
      pointer.active = true
    }

    const onLeave = () => {
      pointer.active = false
    }

    const drawBaseGrid = (origin: number, colors: ReturnType<typeof palette>) => {
      for (let x = origin; x <= width + MINOR_STEP; x += MINOR_STEP) {
        const index = Math.round((x - origin) / MINOR_STEP)
        const major = ((index % MAJOR_EVERY) + MAJOR_EVERY) % MAJOR_EVERY === 0
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.strokeStyle = major ? colors.major : colors.minor
        ctx.lineWidth = major ? 1 : 0.7
        ctx.stroke()
      }

      for (let y = origin; y <= height + MINOR_STEP; y += MINOR_STEP) {
        const index = Math.round((y - origin) / MINOR_STEP)
        const major = ((index % MAJOR_EVERY) + MAJOR_EVERY) % MAJOR_EVERY === 0
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.strokeStyle = major ? colors.major : colors.minor
        ctx.lineWidth = major ? 1 : 0.7
        ctx.stroke()
      }
    }

    const drawHotSegment = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      strength: number,
      colors: ReturnType<typeof palette>,
    ) => {
      if (strength <= 0.02) return
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = colors.hot
      ctx.globalAlpha = 0.2 + strength * 0.75
      ctx.lineWidth = 1 + strength * 1.4
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const tick = (time: number) => {
      if (!running) return
      const colors = palette(theme)
      const drift = reduced ? 0 : (time * 0.008) % MINOR_STEP
      const origin = -MINOR_STEP + drift

      // Smooth pointer for a calm response
      const ease = reduced ? 1 : 0.12
      pointer.x += (pointer.tx - pointer.x) * ease
      pointer.y += (pointer.ty - pointer.y) * ease

      ctx.clearRect(0, 0, width, height)
      drawBaseGrid(origin, colors)

      if (pointer.active) {
        const gx = snap(pointer.x, origin, MINOR_STEP)
        const gy = snap(pointer.y, origin, MINOR_STEP)
        const dx = Math.abs(pointer.x - gx)
        const dy = Math.abs(pointer.y - gy)
        const nearX = Math.max(0, 1 - dx / (MINOR_STEP * 0.7))
        const nearY = Math.max(0, 1 - dy / (MINOR_STEP * 0.7))

        // Soft aura at the snapped cross
        const aura = ctx.createRadialGradient(gx, gy, 0, gx, gy, INFLUENCE)
        aura.addColorStop(0, colors.glow)
        aura.addColorStop(1, 'transparent')
        ctx.fillStyle = aura
        ctx.fillRect(gx - INFLUENCE, gy - INFLUENCE, INFLUENCE * 2, INFLUENCE * 2)

        // Brighten nearest vertical + horizontal lines with distance falloff from cursor
        for (let i = -3; i <= 3; i += 1) {
          const vx = gx + i * MINOR_STEP
          const lineHeat = Math.max(0, 1 - Math.abs(i) / 3.2) * (0.35 + nearX * 0.65)
          drawHotSegment(vx, Math.max(0, gy - INFLUENCE), vx, Math.min(height, gy + INFLUENCE), lineHeat, colors)

          const hy = gy + i * MINOR_STEP
          const rowHeat = Math.max(0, 1 - Math.abs(i) / 3.2) * (0.35 + nearY * 0.65)
          drawHotSegment(Math.max(0, gx - INFLUENCE), hy, Math.min(width, gx + INFLUENCE), hy, rowHeat, colors)
        }

        // Intersection node
        ctx.beginPath()
        ctx.arc(gx, gy, 2.2 + Math.max(nearX, nearY) * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = colors.packet
        ctx.globalAlpha = 0.45 + Math.max(nearX, nearY) * 0.4
        ctx.fill()
        ctx.globalAlpha = 1

        // Data packets riding the lit crosshair
        if (!reduced) {
          for (const packet of packets) {
            packet.t += packet.speed * 0.004 * packet.sign
            if (packet.t > 1 || packet.t < 0) {
              packet.sign = (packet.sign * -1) as 1 | -1
              packet.t = Math.max(0, Math.min(1, packet.t))
            }

            const along = packet.t * 2 - 1
            const x = packet.axis === 'x' ? gx + along * INFLUENCE : gx
            const y = packet.axis === 'y' ? gy + along * INFLUENCE : gy
            const fade = 1 - Math.abs(along)

            ctx.beginPath()
            ctx.arc(x, y, 1.4 + fade * 0.8, 0, Math.PI * 2)
            ctx.fillStyle = colors.packet
            ctx.globalAlpha = 0.25 + fade * 0.55
            ctx.fill()
            ctx.globalAlpha = 1
          }
        }
      }

      frame = window.requestAnimationFrame(tick)
    }

    resize()
    frame = window.requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="network-field" aria-hidden="true" />
}

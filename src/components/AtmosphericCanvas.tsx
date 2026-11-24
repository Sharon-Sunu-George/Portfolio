import { useEffect, useRef } from 'react'
import { destinations } from '../data/prototypeData'

interface AtmosphericCanvasProps {
  cameraRef: React.MutableRefObject<{ x: number; y: number; scale: number }>
  reducedMotion: boolean
}

interface DustMote {
  x: number
  y: number
  radius: number
  alpha: number
  vx: number
  vy: number
  depth: number
}

/**
 * Lightweight HTML5 Canvas layer rendering soft gallery spotlights beneath
 * spatial destinations, subtle architectural coordinate crosshairs, and slow
 * organic dust motes responding gently to camera parallax.
 */
export function AtmosphericCanvas({ cameraRef, reducedMotion }: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Sparse, subtle gallery dust motes (avoiding sci-fi starfield look)
    const motes: DustMote[] = Array.from({ length: 34 }, () => ({
      x: (Math.random() - 0.5) * 2600,
      y: (Math.random() - 0.5) * 1800,
      radius: 0.7 + Math.random() * 1.1,
      alpha: 0.08 + Math.random() * 0.18,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      depth: 0.35 + Math.random() * 0.45,
    }))

    const render = () => {
      const cam = cameraRef.current
      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2 + cam.x
      const centerY = height / 2 + cam.y

      // 1. Subtle architectural coordinate grid (scales cleanly with camera)
      const gridStep = 180 * cam.scale
      if (gridStep > 36) {
        const offsetX = ((centerX % gridStep) + gridStep) % gridStep
        const offsetY = ((centerY % gridStep) + gridStep) % gridStep

        ctx.strokeStyle = 'rgba(236, 232, 225, 0.032)'
        ctx.lineWidth = 1

        ctx.beginPath()
        for (let gx = offsetX; gx < width; gx += gridStep) {
          ctx.moveTo(gx, 0)
          ctx.lineTo(gx, height)
        }
        for (let gy = offsetY; gy < height; gy += gridStep) {
          ctx.moveTo(0, gy)
          ctx.lineTo(width, gy)
        }
        ctx.stroke()

        // Intersection registration ticks
        ctx.fillStyle = 'rgba(236, 232, 225, 0.11)'
        for (let gx = offsetX; gx < width; gx += gridStep) {
          for (let gy = offsetY; gy < height; gy += gridStep) {
            ctx.fillRect(gx - 0.5, gy - 3, 1, 6)
            ctx.fillRect(gx - 3, gy - 0.5, 6, 1)
          }
        }
      }

      // 2. Warm gallery spotlight beneath Origin (0, 0)
      const originRadius = 460 * cam.scale
      const originGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        originRadius
      )
      originGrad.addColorStop(0, 'rgba(236, 232, 225, 0.06)')
      originGrad.addColorStop(0.5, 'rgba(212, 163, 115, 0.025)')
      originGrad.addColorStop(1, 'rgba(9, 10, 13, 0)')
      ctx.fillStyle = originGrad
      ctx.beginPath()
      ctx.arc(centerX, centerY, originRadius, 0, Math.PI * 2)
      ctx.fill()

      // 3. Atmospheric destination light pools
      for (const dest of destinations) {
        const dx = centerX + dest.coords.x * cam.scale
        const dy = centerY + dest.coords.y * cam.scale
        const rad = 420 * cam.scale
        const grad = ctx.createRadialGradient(dx, dy, 0, dx, dy, rad)
        grad.addColorStop(0, dest.spotlightColor)
        grad.addColorStop(0.6, 'rgba(17, 19, 24, 0.04)')
        grad.addColorStop(1, 'rgba(9, 10, 13, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(dx, dy, rad, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4. Slow organic dust motes with depth parallax
      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx
          m.y += m.vy
          if (m.x > 1300) m.x = -1300
          if (m.x < -1300) m.x = 1300
          if (m.y > 900) m.y = -900
          if (m.y < -900) m.y = 900
        }

        const sx = width / 2 + cam.x * m.depth + m.x * cam.scale
        const sy = height / 2 + cam.y * m.depth + m.y * cam.scale
        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue

        ctx.fillStyle = `rgba(236, 232, 225, ${m.alpha})`
        ctx.beginPath()
        ctx.arc(sx, sy, m.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        animationId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [cameraRef, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}

import { useEffect, useRef } from 'react'

interface TopographicCanvasProps {
  variant?: 'hero' | 'about'
  reducedMotion?: boolean
  className?: string
}

export function TopographicCanvas({
  variant = 'hero',
  reducedMotion = false,
  className = '',
}: TopographicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let isVisible = true
    let time = 0

    // Normalized cursor state (-1 to 1) with smooth easing
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0, active: 0, targetActive: 0 }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    io.observe(container)

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      pointer.targetX = Math.max(-1.2, Math.min(1.2, nx))
      pointer.targetY = Math.max(-1.2, Math.min(1.2, ny))
      pointer.targetActive = 1
    }

    const onPointerLeave = () => {
      pointer.targetActive = 0
    }

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    container.addEventListener('mouseleave', onPointerLeave)

    const cols = variant === 'hero' ? 30 : 28
    const rows = variant === 'hero' ? 24 : 22

    const drawFrame = () => {
      if (width === 0 || height === 0) return

      ctx.clearRect(0, 0, width, height)

      // Smoothly ease cursor
      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06
      pointer.active += (pointer.targetActive - pointer.active) * 0.05

      const points: { x: number; y: number; elev: number }[][] = []

      const baseScaleX = width * (variant === 'hero' ? 1.15 : 1.08)
      const baseScaleY = height * (variant === 'hero' ? 0.82 : 0.78)
      const offsetY = variant === 'hero' ? height * 0.56 : height * 0.52

      for (let r = 0; r < rows; r++) {
        const rowPts: { x: number; y: number; elev: number }[] = []
        const v = r / (rows - 1) - 0.5 // -0.5 .. 0.5
        const depth = 0.65 + (r / (rows - 1)) * 0.75

        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1) - 0.5 // -0.5 .. 0.5

          // Organic multi-octave topographic wave
          const wave1 = Math.sin(u * 5.2 + time * 0.65) * Math.cos(v * 4.4 - time * 0.45)
          const wave2 = Math.sin((u + v) * 8.0 - time * 0.4) * 0.35
          const ridge = Math.cos(u * 3.1 - v * 2.8 + time * 0.3) * 0.45

          // Cursor Gaussian deformation
          const dx = u * 2 - pointer.x
          const dy = v * 2 - pointer.y
          const distSq = dx * dx + dy * dy
          const cursorLift = Math.exp(-distSq * 3.2) * 0.95 * pointer.active

          const elev = (wave1 + wave2 + ridge) * 0.48 + cursorLift

          const px = width * 0.5 + u * baseScaleX * depth
          const py = offsetY + v * baseScaleY * depth - elev * (variant === 'hero' ? 36 : 30)

          rowPts.push({ x: px, y: py, elev })
        }
        points.push(rowPts)
      }

      // Draw horizontal topographic contour lines
      for (let r = 0; r < rows; r++) {
        const row = points[r]
        const rowAlpha = 0.14 + (r / rows) * 0.24
        ctx.beginPath()
        ctx.moveTo(row[0].x, row[0].y)
        for (let c = 1; c < cols; c++) {
          const prev = row[c - 1]
          const curr = row[c]
          const mx = (prev.x + curr.x) * 0.5
          const my = (prev.y + curr.y) * 0.5
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my)
        }
        ctx.lineTo(row[cols - 1].x, row[cols - 1].y)
        ctx.strokeStyle =
          variant === 'hero'
            ? `rgba(246, 245, 240, ${rowAlpha.toFixed(3)})`
            : `rgba(246, 245, 240, ${(rowAlpha * 0.9).toFixed(3)})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Draw subtle vertical wireframe ribs
      for (let c = 0; c < cols; c += 2) {
        ctx.beginPath()
        ctx.moveTo(points[0][c].x, points[0][c].y)
        for (let r = 1; r < rows; r++) {
          ctx.lineTo(points[r][c].x, points[r][c].y)
        }
        ctx.strokeStyle = 'rgba(246, 245, 240, 0.08)'
        ctx.lineWidth = 0.75
        ctx.stroke()
      }

      // Draw dot-matrix nodes + tiny #E05A36 vermilion peak accents
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pt = points[r][c]
          const isPeak = pt.elev > 0.72 && (r + c) % 3 === 0

          if (isPeak) {
            ctx.beginPath()
            ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2)
            ctx.fillStyle = '#E05A36'
            ctx.fill()
          } else if ((r + c) % 2 === 0) {
            const dotAlpha = Math.max(0.12, Math.min(0.55, 0.22 + pt.elev * 0.25))
            ctx.beginPath()
            ctx.arc(pt.x, pt.y, 1.15, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(246, 245, 240, ${dotAlpha.toFixed(3)})`
            ctx.fill()
          }
        }
      }
    }

    if (reducedMotion) {
      drawFrame()
    } else {
      const loop = () => {
        if (isVisible) {
          time += 0.014
          drawFrame()
        }
        rafId = requestAnimationFrame(loop)
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('mousemove', onPointerMove)
      container.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [variant, reducedMotion])

  return (
    <div ref={containerRef} className={`w-full h-full relative overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />
    </div>
  )
}

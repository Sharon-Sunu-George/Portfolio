import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { destinations, profileData } from '../data/prototypeData'
import type { DestinationNode } from '../data/prototypeData'
import { AtmosphericCanvas } from './AtmosphericCanvas'
import { RepoDetectiveCaseStudy } from './RepoDetectiveCaseStudy'
import { GithubIcon } from './SocialIcons'
import {
  ArrowUpRight,
  Compass,
  List,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  ArrowRight,
  Mail,
} from 'lucide-react'

interface SpatialViewportProps {
  introComplete: boolean
  reducedMotion: boolean
}

export function SpatialViewport({ introComplete, reducedMotion }: SpatialViewportProps) {
  const worldRef = useRef<HTMLDivElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)

  // Camera state stored in ref for zero-lag 60fps updates
  const cameraRef = useRef({
    x: 0,
    y: 0,
    scale: typeof window !== 'undefined' && window.innerWidth < 640 ? 0.78 : 1,
  })

  // Lightweight UI readout state (throttled updates)
  const [hudCoords, setHudCoords] = useState({ x: 0, y: 0, scale: 100 })
  const [activeWaypoint, setActiveWaypoint] = useState<string>('origin')
  const [openCaseStudy, setOpenCaseStudy] = useState<string | null>(null)
  const [accessibleListMode, setAccessibleListMode] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  // Dragging & pinch state
  const pointerState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    camStartX: 0,
    camStartY: 0,
    vx: 0,
    vy: 0,
    lastX: 0,
    lastY: 0,
  })
  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map())
  const pinchStartDist = useRef<number | null>(null)
  const pinchStartScale = useRef<number>(1)

  const syncDomTransform = useCallback(() => {
    const world = worldRef.current
    if (!world) return
    const { x, y, scale } = cameraRef.current
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`
  }, [])

  const updateHud = useCallback(() => {
    const { x, y, scale } = cameraRef.current
    setHudCoords({
      x: Math.round(-x / scale),
      y: Math.round(-y / scale),
      scale: Math.round(scale * 100),
    })
  }, [])

  // Initial transform & subtle cinematic pullback when intro finishes
  useEffect(() => {
    const baseScale = window.innerWidth < 640 ? 0.78 : 1
    if (!introComplete) {
      cameraRef.current = { x: 0, y: 0, scale: baseScale * 1.18 }
      syncDomTransform()
      return
    }

    if (reducedMotion) {
      cameraRef.current = { x: 0, y: 0, scale: baseScale }
      syncDomTransform()
      updateHud()
      return
    }

    gsap.to(cameraRef.current, {
      x: 0,
      y: 0,
      scale: baseScale,
      duration: 1.25,
      ease: 'power3.out',
      onUpdate: () => {
        syncDomTransform()
        updateHud()
      },
    })
  }, [introComplete, reducedMotion, syncDomTransform, updateHud])

  // Smooth GSAP camera fly-to destination
  const flyTo = useCallback(
    (targetX: number, targetY: number, targetScale?: number, waypointId?: string, onArrive?: () => void) => {
      gsap.killTweensOf(cameraRef.current)
      const mobileScale = window.innerWidth < 640 ? 0.76 : 0.96
      const destScale = targetScale ?? mobileScale

      if (waypointId) setActiveWaypoint(waypointId)

      const destCamX = -targetX * destScale
      const destCamY = -targetY * destScale

      if (reducedMotion) {
        cameraRef.current = { x: destCamX, y: destCamY, scale: destScale }
        syncDomTransform()
        updateHud()
        if (onArrive) onArrive()
        return
      }

      gsap.to(cameraRef.current, {
        x: destCamX,
        y: destCamY,
        scale: destScale,
        duration: 1.1,
        ease: 'power3.inOut',
        onUpdate: () => {
          syncDomTransform()
          updateHud()
        },
        onComplete: () => {
          if (onArrive) onArrive()
        },
      })
    },
    [reducedMotion, syncDomTransform, updateHud]
  )

  const handleReturnToOrigin = useCallback(() => {
    const baseScale = window.innerWidth < 640 ? 0.78 : 1
    flyTo(0, 0, baseScale, 'origin')
  }, [flyTo])

  const handleEnterProject = useCallback(
    (dest: DestinationNode) => {
      if (dest.isPrototypeReady) {
        flyTo(dest.coords.x, dest.coords.y, 1.15, dest.id, () => {
          setOpenCaseStudy(dest.id)
        })
      } else {
        flyTo(dest.coords.x, dest.coords.y, window.innerWidth < 640 ? 0.76 : 0.98, dest.id)
      }
    },
    [flyTo]
  )

  const adjustZoom = useCallback(
    (delta: number) => {
      gsap.killTweensOf(cameraRef.current)
      const prevScale = cameraRef.current.scale
      const nextScale = Math.min(1.6, Math.max(0.42, prevScale + delta))
      const factor = nextScale / prevScale

      if (reducedMotion) {
        cameraRef.current.x *= factor
        cameraRef.current.y *= factor
        cameraRef.current.scale = nextScale
        syncDomTransform()
        updateHud()
        return
      }

      gsap.to(cameraRef.current, {
        x: cameraRef.current.x * factor,
        y: cameraRef.current.y * factor,
        scale: nextScale,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: () => {
          syncDomTransform()
          updateHud()
        },
      })
    },
    [reducedMotion, syncDomTransform, updateHud]
  )

  // Wheel zoom centered around pointer
  useEffect(() => {
    const el = viewportRef.current
    if (!el || accessibleListMode || openCaseStudy) return

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      gsap.killTweensOf(cameraRef.current)

      const zoomFactor = e.deltaY > 0 ? 0.92 : 1.08
      const prevScale = cameraRef.current.scale
      const nextScale = Math.min(1.65, Math.max(0.38, prevScale * zoomFactor))
      const ratio = nextScale / prevScale

      const rect = el.getBoundingClientRect()
      const pointerOffsetX = e.clientX - rect.width / 2
      const pointerOffsetY = e.clientY - rect.height / 2

      cameraRef.current.x = pointerOffsetX - (pointerOffsetX - cameraRef.current.x) * ratio
      cameraRef.current.y = pointerOffsetY - (pointerOffsetY - cameraRef.current.y) * ratio
      cameraRef.current.scale = nextScale

      syncDomTransform()
      updateHud()
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [accessibleListMode, openCaseStudy, syncDomTransform, updateHud])

  // Keyboard shortcuts: Home / R to reset to Origin
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (openCaseStudy || accessibleListMode) return
      if (e.key === 'Home' || (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey)) {
        handleReturnToOrigin()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleReturnToOrigin, openCaseStudy, accessibleListMode])

  // Pointer drag & two-finger pinch zoom
  const handlePointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement
    if (target.closest('button, a')) return

    gsap.killTweensOf(cameraRef.current)
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (activePointers.current.size === 1) {
      pointerState.current = {
        dragging: true,
        startX: e.clientX,
        startY: e.clientY,
        camStartX: cameraRef.current.x,
        camStartY: cameraRef.current.y,
        vx: 0,
        vy: 0,
        lastX: e.clientX,
        lastY: e.clientY,
      }
      setIsDragging(true)
    } else if (activePointers.current.size === 2) {
      pointerState.current.dragging = false
      const pts = Array.from(activePointers.current.values())
      pinchStartDist.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      pinchStartScale.current = cameraRef.current.scale
    }
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!activePointers.current.has(e.pointerId)) return
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (activePointers.current.size === 2 && pinchStartDist.current) {
      const pts = Array.from(activePointers.current.values())
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      const ratio = dist / pinchStartDist.current
      const nextScale = Math.min(1.6, Math.max(0.38, pinchStartScale.current * ratio))
      const scaleDiff = nextScale / cameraRef.current.scale
      cameraRef.current.x *= scaleDiff
      cameraRef.current.y *= scaleDiff
      cameraRef.current.scale = nextScale
      syncDomTransform()
      updateHud()
      return
    }

    if (!pointerState.current.dragging) return
    const dx = e.clientX - pointerState.current.startX
    const dy = e.clientY - pointerState.current.startY

    pointerState.current.vx = e.clientX - pointerState.current.lastX
    pointerState.current.vy = e.clientY - pointerState.current.lastY
    pointerState.current.lastX = e.clientX
    pointerState.current.lastY = e.clientY

    cameraRef.current.x = Math.min(1400, Math.max(-1400, pointerState.current.camStartX + dx))
    cameraRef.current.y = Math.min(1100, Math.max(-1100, pointerState.current.camStartY + dy))
    syncDomTransform()
    updateHud()
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    activePointers.current.delete(e.pointerId)
    if (activePointers.current.size < 2) {
      pinchStartDist.current = null
    }
    if (pointerState.current.dragging) {
      pointerState.current.dragging = false
      setIsDragging(false)

      // Smooth inertial glide
      if (!reducedMotion) {
        const { vx, vy } = pointerState.current
        if (Math.abs(vx) > 1.5 || Math.abs(vy) > 1.5) {
          const targetX = Math.min(1400, Math.max(-1400, cameraRef.current.x + vx * 10))
          const targetY = Math.min(1100, Math.max(-1100, cameraRef.current.y + vy * 10))
          gsap.to(cameraRef.current, {
            x: targetX,
            y: targetY,
            duration: 0.75,
            ease: 'power3.out',
            onUpdate: () => {
              syncDomTransform()
              updateHud()
            },
          })
        }
      }
    }
  }

  // Fallback Accessible Linear Index View
  if (accessibleListMode) {
    return (
      <div className="fixed inset-0 z-30 bg-[#090a0d] text-[#ece8e1] overflow-y-auto editorial-scroll">
        <header className="sticky top-0 z-20 backdrop-blur-md bg-[#090a0d]/85 border-b border-white/[0.08]">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <span className="font-display italic text-xl">Sharon Sunu George</span>
            <button
              type="button"
              onClick={() => setAccessibleListMode(false)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 hover:border-[#d4a373] text-xs font-mono-label uppercase tracking-[0.15em] cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#d4a373]" />
              <span>Spatial View</span>
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-16 space-y-20">
          <section className="space-y-5 border-b border-white/10 pb-12">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#d4a373]">
              Accessible Linear Index // {profileData.institution}
            </p>
            <h1 className="text-4xl sm:text-6xl font-light tracking-tight">
              Sharon Sunu <span className="font-display italic">George</span>
            </h1>
            <p className="text-base text-[#8e8a82] max-w-2xl leading-relaxed">
              {profileData.statement}
            </p>
          </section>

          <section className="space-y-10">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#8e8a82]">
              Project Destinations
            </h2>
            <div className="divide-y divide-white/10">
              {destinations.map((dest) => (
                <article key={dest.id} className="py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="font-mono-label text-[11px]" style={{ color: dest.accentColor }}>
                      {dest.index} // {dest.subtitle}
                    </span>
                    <h3 className="text-3xl font-light">
                      {dest.title}
                      <span className="font-display italic">{dest.italicTitle}</span>
                    </h3>
                    <p className="text-sm text-[#8e8a82] leading-relaxed">{dest.summary}</p>
                  </div>
                  {dest.isPrototypeReady ? (
                    <button
                      type="button"
                      onClick={() => setOpenCaseStudy(dest.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#7ba694]/50 hover:bg-[#7ba694]/15 text-xs font-mono-label uppercase tracking-[0.15em] shrink-0 cursor-pointer"
                    >
                      <span>Open Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="font-mono-label text-[11px] text-[#8e8a82] uppercase tracking-[0.14em]">
                      Queued for Full Build
                    </span>
                  )}
                </article>
              ))}
            </div>
          </section>
        </main>

        {openCaseStudy === 'repo-detective' && (
          <RepoDetectiveCaseStudy
            onReturn={() => setOpenCaseStudy(null)}
            reducedMotion={reducedMotion}
          />
        )}
      </div>
    )
  }

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`fixed inset-0 overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      role="application"
      aria-label="Interactive Spatial Portfolio Canvas"
    >
      {/* Atmospheric Canvas Backdrop */}
      <AtmosphericCanvas cameraRef={cameraRef} reducedMotion={reducedMotion} />

      {/* Top Minimal Persistent HUD */}
      <header className="fixed top-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handleReturnToOrigin}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#111318]/80 backdrop-blur-md border border-white/[0.08] hover:border-white/25 transition-colors cursor-pointer"
            title="Return to Origin (0, 0)"
          >
            <span className="font-display italic text-base text-[#ece8e1]">S</span>
            <span className="text-white/20">/</span>
            <span className="font-mono-label text-[10px] tracking-[0.16em] uppercase text-[#8e8a82]">
              ({hudCoords.x}, {hudCoords.y}) · {hudCoords.scale}%
            </span>
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAccessibleListMode(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111318]/80 backdrop-blur-md border border-white/[0.08] hover:border-white/25 text-[10px] font-mono-label uppercase tracking-[0.16em] text-[#8e8a82] hover:text-[#ece8e1] transition-colors cursor-pointer"
            title="Switch to Linear Accessible Index"
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Index View</span>
          </button>
        </div>
      </header>

      {/* Transformable Infinite Blueprint Layer (Centered at 50vw, 50vh) */}
      <div className="absolute left-1/2 top-1/2 w-0 h-0 z-10">
        <div
          ref={worldRef}
          className="relative w-0 h-0 will-change-transform"
          style={{ transformOrigin: '0 0' }}
        >
          {/* Delicate Architectural SVG Filaments connecting Origin (0,0) to Destinations */}
          <svg
            className="absolute overflow-visible pointer-events-none"
            style={{ left: 0, top: 0, width: 1, height: 1 }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="line-repo" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(236, 232, 225, 0.14)" />
                <stop offset="100%" stopColor="rgba(123, 166, 148, 0.45)" />
              </linearGradient>
              <linearGradient id="line-cyber" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgba(236, 232, 225, 0.14)" />
                <stop offset="100%" stopColor="rgba(196, 116, 110, 0.38)" />
              </linearGradient>
              <linearGradient id="line-case" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(236, 232, 225, 0.14)" />
                <stop offset="100%" stopColor="rgba(212, 163, 115, 0.38)" />
              </linearGradient>
            </defs>

            {/* Filament to RepoDetective */}
            <path
              d="M 180 -40 C 420 -80, 520 -190, 620 -210"
              fill="none"
              stroke="url(#line-repo)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {/* Filament to CyberSentinel */}
            <path
              d="M -180 -35 C -380 -70, -490 -150, -580 -175"
              fill="none"
              stroke="url(#line-cyber)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {/* Filament to CaseLawLibrary */}
            <path
              d="M 20 170 C 60 320, 110 410, 145 480"
              fill="none"
              stroke="url(#line-case)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          {/* ==================== ORIGIN (0, 0) ==================== */}
          <section
            aria-label="Origin: Sharon Sunu George"
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[560px] text-center space-y-6"
            style={{ left: 0, top: 0 }}
          >
            {/* Subtle Registration Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] sm:w-[560px] sm:h-[560px] rounded-full border border-white/[0.045]"
            />

            <div className="relative space-y-5">
              <div className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#d4a373]">
                <span>Origin 0,0</span>
                <span className="text-white/20">•</span>
                <span>{profileData.institution}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-light tracking-tight leading-[1.02]">
                Sharon Sunu{' '}
                <span className="font-display italic text-5xl sm:text-7xl text-[#ece8e1]/95">
                  George
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#8e8a82] max-w-md mx-auto leading-relaxed font-light">
                {profileData.statement}
              </p>

              {/* Subtle Origin Navigation Prompts */}
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEnterProject(destinations[0])}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#7ba694]/15 hover:bg-[#7ba694] border border-[#7ba694]/50 text-[#ece8e1] hover:text-[#090a0d] text-xs font-mono-label uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
                >
                  <span>01 · Explore RepoDetective</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-[#8e8a82] hover:text-[#ece8e1] transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="p-2.5 rounded-full border border-white/10 hover:border-white/30 text-[#8e8a82] hover:text-[#ece8e1] transition-colors"
                    aria-label="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#4b4945] pt-4">
                Drag space to pan · Scroll to zoom
              </p>
            </div>
          </section>

          {/* ==================== DESTINATION 01: REPODETECTIVE (FULL PROTOTYPE) ==================== */}
          <section
            aria-label="Destination 01: RepoDetective"
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[480px]"
            style={{ left: destinations[0].coords.x, top: destinations[0].coords.y }}
          >
            <div className="group relative p-6 sm:p-8 transition-transform duration-500">
              {/* Sculptural Verdigris Blueprint Backdrop Geometry */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full border border-[#7ba694]/15 group-hover:border-[#7ba694]/35 transition-colors duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 w-28 h-28 rounded-full border border-dashed border-[#7ba694]/25 group-hover:rotate-45 transition-transform duration-1000"
              />

              <div className="relative space-y-5">
                <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.22em]">
                  <span className="text-[#7ba694]">Destination 01 // Prototype</span>
                  <span className="text-[#8e8a82]">(760, -220)</span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-light tracking-tight leading-none">
                  Repo<span className="font-display italic text-[#7ba694]">Detective</span>
                </h2>

                <p className="text-sm text-[#ece8e1]/80 leading-relaxed font-light">
                  {destinations[0].summary}
                </p>

                {/* Minimal Architectural Node Preview */}
                <div className="py-3 border-y border-white/[0.08] flex items-center justify-between font-mono-label text-[10px] text-[#8e8a82]">
                  <span>GitTreeNode → ClueSignals → Dossier</span>
                  <span className="text-[#7ba694]">Interactive Case</span>
                </div>

                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => handleEnterProject(destinations[0])}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#ece8e1] hover:bg-[#7ba694] text-[#090a0d] text-xs font-mono-label font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <span>Enter Case Study</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={destinations[0].githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono-label text-[#8e8a82] hover:text-[#ece8e1] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== DESTINATION 02: CYBERSENTINEL (WAYPOINT) ==================== */}
          <section
            aria-label="Destination 02: CyberSentinel"
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[310px] sm:w-[400px]"
            style={{ left: destinations[1].coords.x, top: destinations[1].coords.y }}
          >
            <div className="relative p-6 space-y-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 border border-[#c4746e]/15 rotate-3"
              />
              <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#c4746e]">Destination 02 // Waypoint</span>
                <span className="text-[#8e8a82]">(-740, -190)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                Cyber<span className="font-display italic text-[#c4746e]">Sentinel</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8e8a82] leading-relaxed font-light">
                {destinations[1].summary}
              </p>
              <span className="inline-block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#c4746e]/80 pt-2 border-t border-white/[0.06]">
                Full destination builds after prototype approval
              </span>
            </div>
          </section>

          {/* ==================== DESTINATION 03: CASELAWLIBRARY (WAYPOINT) ==================== */}
          <section
            aria-label="Destination 03: CaseLawLibrary"
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[310px] sm:w-[420px]"
            style={{ left: destinations[2].coords.x, top: destinations[2].coords.y }}
          >
            <div className="relative p-6 space-y-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 border-l border-t border-[#d4a373]/25"
              />
              <div className="flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#d4a373]">Destination 03 // Waypoint</span>
                <span className="text-[#8e8a82]">(180, 580)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                CaseLaw<span className="font-display italic text-[#d4a373]">Library</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#8e8a82] leading-relaxed font-light">
                {destinations[2].summary}
              </p>
              <span className="inline-block font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#d4a373]/80 pt-2 border-t border-white/[0.06]">
                Full destination builds after prototype approval
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Floating Waypoint Dock */}
      <nav
        aria-label="Spatial Waypoints"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 max-w-[94vw] overflow-x-auto"
      >
        <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#111318]/85 backdrop-blur-md border border-white/[0.1] shadow-2xl">
          <button
            type="button"
            onClick={handleReturnToOrigin}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-mono-label uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
              activeWaypoint === 'origin'
                ? 'bg-[#ece8e1] text-[#090a0d] font-medium'
                : 'text-[#8e8a82] hover:text-[#ece8e1]'
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            <span>Origin</span>
          </button>

          {destinations.map((dest) => {
            const isActive = activeWaypoint === dest.id
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() =>
                  flyTo(
                    dest.coords.x,
                    dest.coords.y,
                    window.innerWidth < 640 ? 0.78 : 0.96,
                    dest.id
                  )
                }
                className={`px-3.5 py-2 rounded-full text-[11px] font-mono-label uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white/15 text-[#ece8e1] border border-white/20'
                    : 'text-[#8e8a82] hover:text-[#ece8e1]'
                }`}
              >
                {dest.index} {dest.title}
                {dest.italicTitle}
              </button>
            )
          })}

          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center gap-1 pl-2 ml-1 border-l border-white/10">
            <button
              type="button"
              onClick={() => adjustZoom(-0.18)}
              className="p-2 rounded-full text-[#8e8a82] hover:text-[#ece8e1] hover:bg-white/5 cursor-pointer"
              aria-label="Zoom out"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => adjustZoom(0.18)}
              className="p-2 rounded-full text-[#8e8a82] hover:text-[#ece8e1] hover:bg-white/5 cursor-pointer"
              aria-label="Zoom in"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Subtle Minimap (Desktop) */}
      <aside
        aria-label="Spatial Blueprint Minimap"
        className="hidden md:block fixed bottom-6 right-6 z-30 w-36 h-28 rounded-lg bg-[#111318]/80 backdrop-blur-md border border-white/[0.09] p-2"
      >
        <div className="relative w-full h-full">
          {/* Origin Marker */}
          <button
            type="button"
            onClick={handleReturnToOrigin}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ece8e1] cursor-pointer hover:scale-150 transition-transform"
            title="Origin (0, 0)"
          />
          {/* Destination Dots */}
          {destinations.map((dest) => {
            const leftPct = 50 + (dest.coords.x / 2000) * 100
            const topPct = 50 + (dest.coords.y / 1600) * 100
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => flyTo(dest.coords.x, dest.coords.y, 0.96, dest.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full cursor-pointer hover:scale-150 transition-transform"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  backgroundColor: dest.accentColor,
                }}
                title={`${dest.title}${dest.italicTitle}`}
              />
            )
          })}
          {/* Live Camera Crosshair */}
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-6 h-4 border border-white/40 rounded-[2px]"
            style={{
              left: `${Math.min(92, Math.max(8, 50 + (hudCoords.x / 2000) * 100))}%`,
              top: `${Math.min(88, Math.max(12, 50 + (hudCoords.y / 1600) * 100))}%`,
            }}
          />
        </div>
      </aside>

      {/* Cinematic Case Study View for RepoDetective */}
      {openCaseStudy === 'repo-detective' && (
        <RepoDetectiveCaseStudy
          onReturn={() => {
            setOpenCaseStudy(null)
            flyTo(destinations[0].coords.x, destinations[0].coords.y, 0.96, destinations[0].id)
          }}
          reducedMotion={reducedMotion}
        />
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { portfolioContent, type Locale, type NavSection } from '../data/content'

interface WheelNavProps {
  locale: Locale
}

interface Point {
  x: number
  y: number
}

// Desktop vertical semicircle arc: M 10 18 Q 52 140 10 262 inside viewBox 0 0 60 280
const VP0: Point = { x: 10, y: 18 }
const VP1: Point = { x: 52, y: 140 }
const VP2: Point = { x: 10, y: 262 }
const VERTICAL_PATH = `M ${VP0.x} ${VP0.y} Q ${VP1.x} ${VP1.y} ${VP2.x} ${VP2.y}`

// Mobile horizontal bottom semicircle arc: M 18 50 Q 140 8 262 50 inside viewBox 0 0 280 62
const HP0: Point = { x: 18, y: 50 }
const HP1: Point = { x: 140, y: 8 }
const HP2: Point = { x: 262, y: 50 }
const HORIZONTAL_PATH = `M ${HP0.x} ${HP0.y} Q ${HP1.x} ${HP1.y} ${HP2.x} ${HP2.y}`

const STOP_TS = [0.08, 0.36, 0.64, 0.92] as const
const SNAP_ZONE = 0.18

function bezierPoint(p0: Point, p1: Point, p2: Point, t: number): Point {
  const mt = 1 - t
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  }
}

function computeArcLengthFractions(
  p0: Point,
  p1: Point,
  p2: Point,
  ts: readonly number[],
): number[] {
  const samples = 240
  const lengths = new Array<number>(samples + 1).fill(0)
  let prev = p0
  let total = 0

  for (let i = 1; i <= samples; i++) {
    const t = i / samples
    const curr = bezierPoint(p0, p1, p2, t)
    const dx = curr.x - prev.x
    const dy = curr.y - prev.y
    total += Math.hypot(dx, dy)
    lengths[i] = total
    prev = curr
  }

  return ts.map((t) => {
    const pos = t * samples
    const idx = Math.min(samples - 1, Math.max(0, Math.floor(pos)))
    const frac = pos - idx
    const len = lengths[idx] + frac * (lengths[idx + 1] - lengths[idx])
    return total > 0 ? len / total : t
  })
}

const STOP_LENGTHS = computeArcLengthFractions(VP0, VP1, VP2, STOP_TS)

export function WheelNav({ locale }: WheelNavProps) {
  const { sections } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<NavSection['id']>('top')
  const [hoveredNav, setHoveredNav] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<NavSection['id'] | null>(null)

  const arcTarget = useMotionValue(STOP_LENGTHS[0])
  const arcSpring = useSpring(arcTarget, {
    stiffness: 210,
    damping: 24,
    mass: 0.45,
  })
  const arcLength = prefersReducedMotion ? arcTarget : arcSpring

  useEffect(() => {
    let rafId = 0

    const getDocTop = (id: NavSection['id']): number => {
      const el = document.getElementById(id)
      if (!el) return 0
      return el.getBoundingClientRect().top + window.scrollY
    }

    const updateProgress = () => {
      const scrollY = window.scrollY
      const vh = window.innerHeight
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh,
      )

      const a0 = 0
      const a1 = Math.max(24, getDocTop('highlights') - vh * 0.14)
      const a2 = Math.max(a1 + 50, getDocTop('about') - vh * 0.18)
      const a3 = Math.max(
        a2 + 50,
        Math.min(getDocTop('contact') - vh * 0.22, maxScroll),
      )
      const anchors = [a0, a1, a2, a3]

      if (scrollY <= anchors[0]) {
        arcTarget.set(STOP_LENGTHS[0])
        setActiveId('top')
        return
      }

      if (scrollY >= anchors[3] || maxScroll - scrollY <= 24) {
        arcTarget.set(STOP_LENGTHS[3])
        setActiveId('contact')
        return
      }

      let seg = 0
      for (let i = 0; i < 3; i++) {
        if (scrollY >= anchors[i]) {
          seg = i
        }
      }

      const startY = anchors[seg]
      const endY = anchors[seg + 1]
      const u = Math.min(
        1,
        Math.max(0, (scrollY - startY) / Math.max(1, endY - startY)),
      )

      const startLen = STOP_LENGTHS[seg]
      const endLen = STOP_LENGTHS[seg + 1]
      const span = endLen - startLen

      if (u <= SNAP_ZONE) {
        arcTarget.set(startLen)
        setActiveId(sections[seg].id)
      } else if (u >= 1 - SNAP_ZONE) {
        arcTarget.set(endLen)
        setActiveId(sections[seg + 1].id)
      } else {
        const v = (u - SNAP_ZONE) / (1 - 2 * SNAP_ZONE)
        arcTarget.set(startLen + 0.12 * span + v * 0.76 * span)
        setActiveId(v < 0.5 ? sections[seg].id : sections[seg + 1].id)
      }
    }

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate)
      resizeObserver.observe(document.body)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver?.disconnect()
    }
  }, [arcTarget, sections])

  const scrollToSection = (id: NavSection['id']) => {
    if (id === 'top') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
      return
    }
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeId),
  )
  const activeSection = sections[activeIndex] ?? sections[0]

  return (
    <>
      {/* Desktop / Tablet: Left curved arc "wheel bar" navigation */}
      <nav
        id="wheel-nav"
        aria-label={locale === 'no' ? 'Seksjonsnavigasjon' : 'Section navigation'}
        onMouseEnter={() => setHoveredNav(true)}
        onMouseLeave={() => {
          setHoveredNav(false)
          setHoveredItem(null)
        }}
        onFocus={() => setHoveredNav(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setHoveredNav(false)
            setHoveredItem(null)
          }
        }}
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 select-none md:block lg:left-7"
      >
        <div className="relative h-[280px] w-[164px]">
          <svg
            width="60"
            height="280"
            viewBox="0 0 60 280"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <path
              d={VERTICAL_PATH}
              stroke="rgba(255, 255, 255, 0.13)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <motion.path
              d={VERTICAL_PATH}
              stroke="#6ca8e6"
              strokeWidth="1.6"
              strokeLinecap="round"
              style={{ pathLength: arcLength }}
            />
          </svg>

          {sections.map((section, idx) => {
            const t = STOP_TS[idx] ?? 0
            const { x, y } = bezierPoint(VP0, VP1, VP2, t)
            const isActive = section.id === activeId
            const isHovered = hoveredItem === section.id
            const showLabel = hoveredNav || isActive

            return (
              <button
                key={section.id}
                type="button"
                id={`wheel-nav-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                onMouseEnter={() => setHoveredItem(section.id)}
                onMouseLeave={() => setHoveredItem(null)}
                aria-current={isActive ? 'location' : undefined}
                aria-label={section.label[locale]}
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-3 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-250 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-[#6ca8e6] ring-4 ring-[#6ca8e6]/20'
                      : isHovered
                        ? 'h-2 w-2 bg-[#eef1f6]'
                        : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-white/65'
                  }`}
                />

                <span
                  style={{ left: '28px' }}
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-light tracking-[0.02em] transition-all duration-200 ${
                    showLabel
                      ? 'translate-x-0 opacity-100'
                      : '-translate-x-1.5 opacity-0'
                  } ${
                    isActive
                      ? 'text-[#6ca8e6]'
                      : isHovered
                        ? 'text-[#eef1f6]'
                        : 'text-[#8f98a6]'
                  }`}
                >
                  {section.label[locale]}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Mobile: Bottom-centered horizontal semicircle navigation matching desktop concept */}
      <nav
        id="mobile-wheel-nav"
        aria-label={locale === 'no' ? 'Seksjonsnavigasjon' : 'Section navigation'}
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center select-none pb-[max(0.5rem,env(safe-area-inset-bottom))] pointer-events-none md:hidden"
      >
        {/* Subtle bottom aura so arch stays legible over scrolled content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{
            background:
              'linear-gradient(to top, rgba(9, 12, 17, 0.92) 0%, rgba(9, 12, 17, 0.58) 55%, rgba(9, 12, 17, 0) 100%)',
          }}
        />

        <div className="pointer-events-auto relative h-[62px] w-[280px]">
          <svg
            width="280"
            height="62"
            viewBox="0 0 280 62"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
          >
            <path
              d={HORIZONTAL_PATH}
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <motion.path
              d={HORIZONTAL_PATH}
              stroke="#6ca8e6"
              strokeWidth="1.75"
              strokeLinecap="round"
              style={{ pathLength: arcLength }}
            />
          </svg>

          {sections.map((section, idx) => {
            const t = STOP_TS[idx] ?? 0
            const { x, y } = bezierPoint(HP0, HP1, HP2, t)
            const isActive = section.id === activeId

            return (
              <button
                key={section.id}
                type="button"
                id={`mobile-nav-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                aria-current={isActive ? 'location' : undefined}
                aria-label={section.label[locale]}
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-3 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-250 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-[#6ca8e6] ring-4 ring-[#6ca8e6]/22'
                      : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-white/65'
                  }`}
                />
              </button>
            )
          })}

          {/* Active section label nestled cleanly under the apex of the arch */}
          <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-light tracking-[0.03em] text-[#cfd6e2]">
            {activeSection.label[locale]}
          </span>
        </div>
      </nav>
    </>
  )
}

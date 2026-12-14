import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioContent, type Locale, type NavSection } from '../data/content'

interface WheelNavProps {
  locale: Locale
}

// Quadratic Bézier curve: M 10 18 Q 52 140 10 262 inside viewBox 0 0 60 280
const P0 = { x: 10, y: 18 }
const P1 = { x: 52, y: 140 }
const P2 = { x: 10, y: 262 }
const CURVE_PATH = `M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`
const STOP_TS = [0.08, 0.36, 0.64, 0.92] as const

function bezierPoint(t: number): { x: number; y: number } {
  const mt = 1 - t
  return {
    x: mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x,
    y: mt * mt * P0.y + 2 * mt * t * P1.y + t * t * P2.y,
  }
}

export function WheelNav({ locale }: WheelNavProps) {
  const { sections } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<NavSection['id']>('top')
  const [hoveredNav, setHoveredNav] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<NavSection['id'] | null>(null)

  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (docHeight - scrollBottom <= 64) {
        setActiveId('contact')
        return
      }

      const triggerY = window.innerHeight * 0.45
      let current: NavSection['id'] = 'top'

      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          current = section.id
        }
      }

      setActiveId(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sections])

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
  const activeT = STOP_TS[activeIndex] ?? STOP_TS[0]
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
          {/* Curved arc SVG spine */}
          <svg
            width="60"
            height="280"
            viewBox="0 0 60 280"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <path
              d={CURVE_PATH}
              stroke="rgba(255, 255, 255, 0.13)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <motion.path
              d={CURVE_PATH}
              stroke="#6ca8e6"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: activeT }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 180, damping: 28 }
              }
            />
          </svg>

          {/* Interactive nodes positioned exactly along the Bézier curve */}
          {sections.map((section, idx) => {
            const t = STOP_TS[idx] ?? 0
            const { x, y } = bezierPoint(t)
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
                {/* Dot node */}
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

                {/* Section label appearing beside curve on hover or for active section (Poppins Light) */}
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

      {/* Mobile: Quiet bottom-center dot rail */}
      <nav
        id="mobile-wheel-nav"
        aria-label={locale === 'no' ? 'Seksjonsnavigasjon' : 'Section navigation'}
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#0b0e14]/90 px-4 py-2 backdrop-blur-md md:hidden"
      >
        <div className="flex items-center gap-2">
          {sections.map((section) => {
            const isActive = section.id === activeId
            return (
              <button
                key={section.id}
                type="button"
                id={`mobile-nav-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                aria-current={isActive ? 'location' : undefined}
                aria-label={section.label[locale]}
                className="flex h-5 w-5 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'h-2 w-2 bg-[#6ca8e6] ring-4 ring-[#6ca8e6]/20'
                      : 'h-1.5 w-1.5 bg-white/25'
                  }`}
                />
              </button>
            )
          })}
        </div>
        <span className="h-3 w-px bg-white/10" aria-hidden="true" />
        <span className="min-w-[54px] text-[11px] font-light tracking-[0.02em] text-[#cfd6e2]">
          {activeSection.label[locale]}
        </span>
      </nav>
    </>
  )
}

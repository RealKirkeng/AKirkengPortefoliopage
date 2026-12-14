import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function MouseBacklight() {
  const prefersReducedMotion = useReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : false,
  )

  const enabled = hasFinePointer && !prefersReducedMotion

  const rawX = useMotionValue(-400)
  const rawY = useMotionValue(-400)
  const rawOpacity = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.45 })
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.45 })
  const smoothOpacity = useSpring(rawOpacity, { stiffness: 120, damping: 26 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const sync = (event: MediaQueryListEvent) => setHasFinePointer(event.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onPointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      rawOpacity.set(1)
    }

    const onMouseLeave = () => {
      rawOpacity.set(0)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled, rawOpacity, rawX, rawY])

  if (!enabled) return null

  return (
    <div
      id="mouse-backlight"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <motion.div
        data-testid="mouse-backlight-glow"
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          background:
            'radial-gradient(circle, rgba(108, 168, 230, 0.15) 0%, rgba(38, 86, 152, 0.075) 38%, rgba(11, 13, 18, 0) 72%)',
        }}
        className="-ml-[320px] -mt-[320px] h-[640px] w-[640px] rounded-full will-change-transform"
      />
    </div>
  )
}

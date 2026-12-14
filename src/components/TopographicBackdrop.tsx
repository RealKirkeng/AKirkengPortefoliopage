import type { CSSProperties } from 'react'
import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion'

interface TopographicBackdropProps {
  className?: string
  style?: CSSProperties
  mouseX?: MotionValue<number>
  mouseY?: MotionValue<number>
}

export function TopographicBackdrop({
  className = '',
  style,
  mouseX,
  mouseY,
}: TopographicBackdropProps) {
  const zeroX = useMotionValue(0)
  const zeroY = useMotionValue(0)
  const fgX = mouseX ?? zeroX
  const fgY = mouseY ?? zeroY

  const bgX = useTransform(fgX, (v) => v * -0.55)
  const bgY = useTransform(fgY, (v) => v * -0.55)

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={style}
    >
      {/* Split-depth Nordic contour lines reacting in opposite planes to pointer movement */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.34]"
      >
        <defs>
          <linearGradient id="topo-subtle" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ca8e6" stopOpacity="0.04" />
            <stop offset="50%" stopColor="#9ec2ea" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#6ca8e6" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="topo-deep" x1="1440" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ca8e6" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#7d95b5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6ca8e6" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <motion.g style={{ x: bgX, y: bgY }}>
          <path
            d="M-110 250C70 305 225 225 385 160C545 95 690 128 840 92C990 56 1165 -20 1480 42"
            stroke="url(#topo-deep)"
            strokeWidth="1"
          />
          <path
            d="M190 890C360 795 515 765 695 660C875 555 965 430 1165 415C1365 400 1455 470 1580 448"
            stroke="url(#topo-deep)"
            strokeWidth="0.95"
          />
        </motion.g>

        <motion.g style={{ x: fgX, y: fgY }}>
          <path
            d="M-120 620C95 540 240 610 415 530C590 450 660 280 865 255C1070 230 1235 350 1540 265"
            stroke="url(#topo-subtle)"
            strokeWidth="1.15"
          />
          <path
            d="M-90 685C130 605 275 665 460 578C645 491 715 325 915 302C1115 279 1280 400 1560 325"
            stroke="url(#topo-subtle)"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    </div>
  )
}

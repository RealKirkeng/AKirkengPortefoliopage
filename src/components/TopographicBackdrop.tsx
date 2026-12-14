import type { CSSProperties } from 'react'

interface TopographicBackdropProps {
  className?: string
  style?: CSSProperties
}

export function TopographicBackdrop({
  className = '',
  style,
}: TopographicBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={style}
    >
      {/* Subtle Nordic contour lines (restrained contrast) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.20]"
      >
        <defs>
          <linearGradient id="topo-subtle" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ca8e6" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#8fa7c2" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#6ca8e6" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <path
          d="M-120 620C95 540 240 610 415 530C590 450 660 280 865 255C1070 230 1235 350 1540 265"
          stroke="url(#topo-subtle)"
          strokeWidth="1"
        />
        <path
          d="M-90 685C130 605 275 665 460 578C645 491 715 325 915 302C1115 279 1280 400 1560 325"
          stroke="url(#topo-subtle)"
          strokeWidth="0.9"
        />
        <path
          d="M-110 250C70 305 225 225 385 160C545 95 690 128 840 92C990 56 1165 -20 1480 42"
          stroke="url(#topo-subtle)"
          strokeWidth="0.9"
        />
        <path
          d="M190 890C360 795 515 765 695 660C875 555 965 430 1165 415C1365 400 1455 470 1580 448"
          stroke="url(#topo-subtle)"
          strokeWidth="0.85"
        />
      </svg>
    </div>
  )
}

import type { CSSProperties } from 'react'

interface TopographicBackdropProps {
  variant?: 'hero' | 'section'
  className?: string
  style?: CSSProperties
}

export function TopographicBackdrop({
  variant = 'hero',
  className = '',
  style,
}: TopographicBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={style}
    >
      {/* Soft Nordic glacial & warm coastal horizon ambient glow */}
      {variant === 'hero' ? (
        <>
          <div
            className="absolute left-1/2 top-[44%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(114, 190, 248, 0.22) 0%, rgba(56, 128, 196, 0.11) 42%, rgba(6, 13, 27, 0) 74%)',
            }}
          />
          <div
            className="absolute right-[12%] top-[24%] h-[320px] w-[380px] rounded-full blur-3xl opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(210, 194, 170, 0.09) 0%, rgba(6, 13, 27, 0) 70%)',
            }}
          />
        </>
      ) : (
        <div
          className="absolute right-[8%] top-0 h-[420px] w-[420px] rounded-full blur-3xl opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(114, 190, 248, 0.1) 0%, rgba(6, 13, 27, 0) 72%)',
          }}
        />
      )}

      {/* Subtle organic Nordic fjord / terrain topographic contour lines */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.38]"
      >
        <defs>
          <linearGradient id="topo-stroke-ice" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#72bef8" stopOpacity="0.03" />
            <stop offset="48%" stopColor="#9ecdf7" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#d2c2aa" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="topo-stroke-soft" x1="1440" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d2c2aa" stopOpacity="0.03" />
            <stop offset="52%" stopColor="#72bef8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#72bef8" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <path
          d="M-120 620C95 540 240 610 415 530C590 450 660 280 865 255C1070 230 1235 350 1540 265"
          stroke="url(#topo-stroke-ice)"
          strokeWidth="1.1"
        />
        <path
          d="M-90 675C130 595 275 655 460 568C645 481 715 315 915 292C1115 269 1280 390 1560 315"
          stroke="url(#topo-stroke-ice)"
          strokeWidth="1"
        />
        <path
          d="M-60 735C165 655 315 705 510 612C705 519 775 358 968 338C1161 318 1320 432 1580 368"
          stroke="url(#topo-stroke-soft)"
          strokeWidth="0.95"
        />
        <path
          d="M-110 250C70 305 225 225 385 160C545 95 690 128 840 92C990 56 1165 -20 1480 42"
          stroke="url(#topo-stroke-soft)"
          strokeWidth="0.9"
        />
        <path
          d="M-80 305C110 355 265 275 425 212C585 149 725 178 880 140C1035 102 1200 30 1510 88"
          stroke="url(#topo-stroke-ice)"
          strokeWidth="0.85"
        />
        <path
          d="M190 890C360 795 515 765 695 660C875 555 965 430 1165 415C1365 400 1455 470 1580 448"
          stroke="url(#topo-stroke-soft)"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  )
}

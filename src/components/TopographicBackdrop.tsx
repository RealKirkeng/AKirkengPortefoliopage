import type { CSSProperties } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion'

interface TopographicBackdropProps {
  className?: string
  style?: CSSProperties
  mouseX?: MotionValue<number>
  mouseY?: MotionValue<number>
}

// Identical M + 3 C command topology across keyframes so SVG d-morphing stays silky-smooth
const BG_WAVE_1: string[] = [
  'M-160 250C40 310 215 225 385 160C555 95 690 128 840 92C990 56 1165 -18 1560 44',
  'M-160 218C55 268 235 178 405 128C575 78 708 164 862 118C1016 72 1180 14 1560 72',
  'M-160 278C30 338 205 256 372 192C539 128 678 96 828 64C978 32 1150 -36 1560 18',
  'M-160 250C40 310 215 225 385 160C555 95 690 128 840 92C990 56 1165 -18 1560 44',
]

const BG_WAVE_2: string[] = [
  'M140 920C335 810 505 768 695 660C885 552 965 430 1165 415C1365 400 1465 470 1620 448',
  'M120 930C325 772 522 722 718 622C914 522 988 468 1190 448C1392 428 1475 430 1620 412',
  'M165 912C350 838 492 798 676 694C860 590 950 398 1146 384C1342 370 1455 496 1620 476',
  'M140 920C335 810 505 768 695 660C885 552 965 430 1165 415C1365 400 1465 470 1620 448',
]

const FG_WAVE_1: string[] = [
  'M-160 620C80 540 240 610 415 530C590 450 660 280 865 255C1070 230 1235 350 1600 265',
  'M-160 582C95 494 268 648 442 562C616 476 688 318 892 288C1096 258 1250 306 1600 226',
  'M-160 652C70 578 220 568 394 494C568 420 640 248 846 226C1052 204 1222 386 1600 302',
  'M-160 620C80 540 240 610 415 530C590 450 660 280 865 255C1070 230 1235 350 1600 265',
]

const FG_WAVE_2: string[] = [
  'M-150 688C110 605 275 665 460 578C645 491 715 325 915 302C1115 279 1280 400 1610 325',
  'M-150 724C128 646 252 622 436 538C620 454 694 290 894 270C1094 250 1265 436 1610 362',
  'M-150 652C94 564 298 704 484 614C670 524 742 362 942 336C1142 310 1296 358 1610 286',
  'M-150 688C110 605 275 665 460 578C645 491 715 325 915 302C1115 279 1280 400 1610 325',
]

export function TopographicBackdrop({
  className = '',
  style,
  mouseX,
  mouseY,
}: TopographicBackdropProps) {
  const prefersReducedMotion = useReducedMotion()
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
      {/* Split-depth Nordic contour lines flowing smoothly and reacting in opposite planes to pointer movement */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.42]"
      >
        <defs>
          <linearGradient id="topo-subtle" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ca8e6" stopOpacity="0.04" />
            <stop offset="50%" stopColor="#9ec2ea" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6ca8e6" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="topo-deep" x1="1440" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ca8e6" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#7d95b5" stopOpacity="0.19" />
            <stop offset="100%" stopColor="#6ca8e6" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <motion.g style={{ x: bgX, y: bgY }}>
          <motion.path
            d={BG_WAVE_1[0]}
            animate={prefersReducedMotion ? undefined : { d: BG_WAVE_1 }}
            transition={{ duration: 15, ease: 'easeInOut', repeat: Infinity }}
            stroke="url(#topo-deep)"
            strokeWidth="1"
          />
          <motion.path
            d={BG_WAVE_2[0]}
            animate={prefersReducedMotion ? undefined : { d: BG_WAVE_2 }}
            transition={{ duration: 19, ease: 'easeInOut', repeat: Infinity }}
            stroke="url(#topo-deep)"
            strokeWidth="0.95"
          />
        </motion.g>

        <motion.g style={{ x: fgX, y: fgY }}>
          <motion.path
            d={FG_WAVE_1[0]}
            animate={prefersReducedMotion ? undefined : { d: FG_WAVE_1 }}
            transition={{ duration: 14, ease: 'easeInOut', repeat: Infinity }}
            stroke="url(#topo-subtle)"
            strokeWidth="1.15"
          />
          <motion.path
            d={FG_WAVE_2[0]}
            animate={prefersReducedMotion ? undefined : { d: FG_WAVE_2 }}
            transition={{ duration: 18, ease: 'easeInOut', repeat: Infinity }}
            stroke="url(#topo-subtle)"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    </div>
  )
}

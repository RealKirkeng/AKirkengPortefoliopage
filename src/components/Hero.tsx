import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { assetUrl, portfolioContent, type Locale } from '../data/content'
import { TopographicBackdrop } from './TopographicBackdrop'

interface HeroProps {
  locale: Locale
}

export function Hero({ locale }: HeroProps) {
  const { hero, contact } = portfolioContent
  const heroRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const enableStickyScroll = !prefersReducedMotion

  // Travel exactly across the pinned sticky scroll distance (0 -> 1 before sticky unpins)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
    restDelta: 0.001,
  })

  const backdropScale = useTransform(smoothProgress, [0, 1], [1, 1.07])
  const backdropOpacity = useTransform(smoothProgress, [0, 0.95], [1, 0])

  const displayY = useTransform(smoothProgress, [0, 0.56], [0, -110])
  const displayScale = useTransform(smoothProgress, [0, 0.56], [1, 1.09])
  const displayOpacity = useTransform(smoothProgress, [0, 0.44], [1, 0])

  const portraitY = useTransform(smoothProgress, [0, 1], [0, -28])
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 1.05])
  const portraitOpacity = useTransform(smoothProgress, [0.46, 0.96], [1, 0])

  const foregroundY = useTransform(smoothProgress, [0, 0.42], [0, -48])
  const foregroundOpacity = useTransform(smoothProgress, [0, 0.34], [1, 0])

  const portraitSrc = assetUrl('portrait.png')
  const cvHref = assetUrl(contact.cvFilename)

  return (
    <section
      id="top"
      ref={heroRef}
      className={
        enableStickyScroll
          ? 'relative h-[155vh] md:h-[182vh]'
          : 'relative min-h-[100svh]'
      }
    >
      <div
        className={
          enableStickyScroll
            ? 'sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-12 pb-16 md:pt-14 md:pb-12'
            : 'relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-14 pb-20'
        }
      >
        {/* Layer 0: Subtle contours + restrained deep navy backlight behind suit */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={
            enableStickyScroll
              ? { scale: backdropScale, opacity: backdropOpacity }
              : { scale: 1, opacity: 1 }
          }
        >
          <TopographicBackdrop />
          <div
            className="absolute left-1/2 top-[52%] h-[440px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:w-[440px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(108, 168, 230, 0.17) 0%, rgba(26, 56, 98, 0.10) 48%, transparent 76%)',
            }}
          />
        </motion.div>

        {/* Quiet top context line (Poppins Light) */}
        <motion.div
          style={
            enableStickyScroll
              ? { y: foregroundY, opacity: foregroundOpacity }
              : { y: 0, opacity: 1 }
          }
          className="relative z-30"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="px-4 text-center text-xs font-light tracking-[0.03em] text-[#8f98a6]"
          >
            {hero.locationLine[locale]}
          </motion.p>
        </motion.div>

        {/* Center-stage depth stack: Display typography behind solid PNG portrait */}
        <div className="pointer-events-none relative flex w-full flex-1 items-end justify-center">
          {/* Layer 1: Architectural display typography behind portrait (Poppins Medium) */}
          <motion.div
            style={
              enableStickyScroll
                ? {
                    y: displayY,
                    scale: displayScale,
                    opacity: displayOpacity,
                  }
                : { y: 0, scale: 1, opacity: 1 }
            }
            className="absolute inset-x-0 top-[14%] z-10 flex flex-col items-center justify-center px-3 text-center select-none sm:top-[15%] md:top-[16%]"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                aria-label="Andreas Skimmeland Kirkeng"
                className="font-display flex flex-col items-center font-medium uppercase tracking-[-0.04em] text-[#eef1f6]/88 leading-[0.87]"
                style={{
                  fontSize: 'clamp(3.2rem, 11vw, 9.8rem)',
                }}
              >
                <span>{hero.firstName}</span>
                <span className="text-[#c8d4e3]/74">{hero.lastName}</span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Layer 2: Centered transparent PNG portrait with smooth bottom alpha mask (zero hard edge) */}
          <motion.div
            style={
              enableStickyScroll
                ? {
                    y: portraitY,
                    scale: portraitScale,
                    opacity: portraitOpacity,
                  }
                : { y: 0, scale: 1, opacity: 1 }
            }
            className="relative z-20 flex items-end justify-center"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                opacity: { duration: 0.38, ease: 'easeOut' },
                y: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <img
                src={portraitSrc}
                alt={hero.portraitAlt[locale]}
                width={249}
                height={590}
                decoding="async"
                fetchPriority="high"
                className="h-[clamp(330px,54svh,565px)] w-auto max-w-none select-none object-contain object-bottom md:h-[clamp(400px,64vh,585px)]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 66%, rgba(0,0,0,0.45) 84%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 66%, rgba(0,0,0,0.45) 84%, transparent 100%)',
                  filter: 'drop-shadow(0 20px 36px rgba(4, 8, 16, 0.75))',
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Layer 3: Foreground 1-line mission (Regular) & crisp CTAs (Light) */}
        <motion.div
          style={
            enableStickyScroll
              ? { y: foregroundY, opacity: foregroundOpacity }
              : { y: 0, opacity: 1 }
          }
          className="relative z-30 -mt-12 w-full max-w-xl px-5 sm:-mt-16"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <p className="max-w-lg text-[15px] font-normal leading-relaxed text-[#dbe2ec] sm:text-base">
              {hero.mission[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <a
                id="hero-cta-cv"
                href={cvHref}
                download={contact.cvFilename}
                className="inline-flex items-center gap-2 rounded-full bg-[#eef1f6] px-5 py-2.5 text-sm font-light tracking-[0.02em] text-[#090d14] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{hero.primaryCta[locale]}</span>
              </a>

              <a
                id="hero-cta-highlights"
                href="#highlights"
                className="inline-flex items-center gap-1.5 text-sm font-light tracking-[0.02em] text-[#9aa4b3] transition-colors hover:text-[#eef1f6]"
              >
                <span>{hero.secondaryCta[locale]}</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#6ca8e6]" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

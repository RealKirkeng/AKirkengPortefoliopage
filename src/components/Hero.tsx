import { useEffect, useRef, useState } from 'react'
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
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const enableStickyScroll = isDesktop && !prefersReducedMotion

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  })

  const backdropScale = useTransform(smoothProgress, [0, 1], [1, 1.06])
  const backdropOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.15])

  const displayY = useTransform(smoothProgress, [0, 0.72], [0, -125])
  const displayScale = useTransform(smoothProgress, [0, 0.72], [1, 1.1])
  const displayOpacity = useTransform(smoothProgress, [0, 0.42], [1, 0])

  const portraitY = useTransform(smoothProgress, [0, 0.94], [0, 40])
  const portraitScale = useTransform(smoothProgress, [0, 0.94], [1, 1.06])
  const portraitOpacity = useTransform(smoothProgress, [0.42, 0.94], [1, 0])

  const foregroundY = useTransform(smoothProgress, [0, 0.45], [0, -54])
  const foregroundOpacity = useTransform(smoothProgress, [0, 0.36], [1, 0])

  const portraitSrc = assetUrl('portrait.png')
  const cvHref = assetUrl(contact.cvFilename)

  return (
    <section
      id="top"
      ref={heroRef}
      className={
        enableStickyScroll
          ? 'relative h-[168vh]'
          : 'relative min-h-[100svh] overflow-hidden'
      }
    >
      <div
        className={
          enableStickyScroll
            ? 'sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-12 pb-10 lg:pt-14 lg:pb-12'
            : 'relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-14 pb-20'
        }
      >
        {/* Layer 0: Subtle contours + quiet deep navy lighting behind navy suit */}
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

        {/* Quiet top context line (no navbar, no uppercase pill clutter) */}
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
            className="px-4 text-center text-xs tracking-wide text-[#8f98a6]"
          >
            {hero.locationLine[locale]}
          </motion.p>
        </motion.div>

        {/* Center-stage depth stack: Display typography behind solid PNG portrait */}
        <div className="pointer-events-none relative flex w-full flex-1 items-end justify-center">
          {/* Layer 1: Architectural display typography behind portrait */}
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
                className="font-display flex flex-col items-center font-bold uppercase tracking-[-0.045em] text-[#eef1f6]/86 leading-[0.86]"
                style={{
                  fontSize: 'clamp(3.35rem, 11.4vw, 10rem)',
                }}
              >
                <span>{hero.firstName}</span>
                <span className="text-[#c8d4e3]/72">{hero.lastName}</span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Layer 2: Centered transparent PNG portrait */}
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
                className="h-[clamp(340px,56svh,570px)] w-auto max-w-none select-none object-contain object-bottom md:h-[clamp(400px,64vh,585px)]"
                style={{
                  filter: 'drop-shadow(0 20px 36px rgba(4, 8, 16, 0.78))',
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Seamless bottom vignette fading lower suit smoothly into dark midnight canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-[36svh] min-h-[210px]"
          style={{
            background:
              'linear-gradient(to top, rgba(9, 14, 24, 0.98) 0%, rgba(9, 14, 24, 0.88) 38%, rgba(9, 14, 24, 0.44) 70%, rgba(9, 14, 24, 0) 100%)',
          }}
        />

        {/* Layer 3: Foreground 1-line mission & quiet architectural CTAs */}
        <motion.div
          style={
            enableStickyScroll
              ? { y: foregroundY, opacity: foregroundOpacity }
              : { y: 0, opacity: 1 }
          }
          className="relative z-30 -mt-10 w-full max-w-xl px-5 sm:-mt-14"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <p className="max-w-lg text-[15px] leading-relaxed text-[#dbe2ec] sm:text-base">
              {hero.mission[locale]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <a
                id="hero-cta-cv"
                href={cvHref}
                download={contact.cvFilename}
                className="inline-flex items-center gap-2 rounded-md bg-[#eef1f6] px-4 py-2.5 text-sm font-medium text-[#090d14] transition-colors hover:bg-white"
              >
                <Download className="h-4 w-4" />
                <span>{hero.primaryCta[locale]}</span>
              </a>

              <a
                id="hero-cta-highlights"
                href="#highlights"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8f98a6] transition-colors hover:text-[#eef1f6]"
              >
                <span>{hero.secondaryCta[locale]}</span>
                <ArrowDown className="h-4 w-4 text-[#6ca8e6]" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

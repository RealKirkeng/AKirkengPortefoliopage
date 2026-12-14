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

  // Depth-split transforms (desktop sticky sequence)
  const backdropScale = useTransform(smoothProgress, [0, 1], [1, 1.08])
  const backdropOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.15])

  const displayY = useTransform(smoothProgress, [0, 0.72], [0, -125])
  const displayScale = useTransform(smoothProgress, [0, 0.72], [1, 1.12])
  const displayOpacity = useTransform(smoothProgress, [0, 0.42], [1, 0])

  const portraitY = useTransform(smoothProgress, [0, 0.94], [0, 42])
  const portraitScale = useTransform(smoothProgress, [0, 0.94], [1, 1.07])
  const portraitOpacity = useTransform(smoothProgress, [0.42, 0.94], [1, 0])

  const foregroundY = useTransform(smoothProgress, [0, 0.45], [0, -56])
  const foregroundOpacity = useTransform(smoothProgress, [0, 0.36], [1, 0])

  const portraitSrc = assetUrl('portrait.png')
  const cvHref = assetUrl(contact.cvFilename)
  const eyebrowParts = hero.eyebrowParts[locale]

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
            ? 'sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-20 pb-7 lg:pt-24 lg:pb-8'
            : 'relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-24 pb-8'
        }
      >
        {/* Layer 0: Nordic topographic contours & deliberate backlight behind navy suit */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={
            enableStickyScroll
              ? { scale: backdropScale, opacity: backdropOpacity }
              : undefined
          }
        >
          <TopographicBackdrop variant="hero" />
          {/* Targeted chest/shoulder arctic rim halo for crisp separation of navy suit */}
          <div
            className="absolute left-1/2 top-[52%] h-[460px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:w-[460px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(130, 198, 250, 0.28) 0%, rgba(74, 138, 204, 0.14) 46%, rgba(6, 13, 27, 0) 76%)',
            }}
          />
        </motion.div>

        {/* Top micro-eyebrow (clean monospace, warm sand dots, zero pulsing pills) */}
        <motion.div
          style={
            enableStickyScroll
              ? { y: foregroundY, opacity: foregroundOpacity }
              : undefined
          }
          className="relative z-30"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 text-center"
          >
            {eyebrowParts.map((part, index) => (
              <span key={part} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`text-[#d2c2aa] ${index === 2 ? 'hidden sm:inline' : ''}`}
                  >
                    ·
                  </span>
                )}
                <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#b4c4d9] uppercase sm:text-[11px]">
                  {part}
                </span>
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Center-stage depth stack: Layer 1 (huge typography behind) + Layer 2 (PNG portrait) */}
        <div className="pointer-events-none relative flex flex-1 w-full items-end justify-center">
          {/* Layer 1: Architectural display typography behind PNG portrait */}
          <motion.div
            style={
              enableStickyScroll
                ? {
                    y: displayY,
                    scale: displayScale,
                    opacity: displayOpacity,
                  }
                : undefined
            }
            className="absolute inset-x-0 top-[14%] z-10 flex flex-col items-center justify-center px-3 text-center select-none sm:top-[15%] md:top-[17%]"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                aria-label="Andreas Skimmeland Kirkeng"
                className="font-display flex flex-col items-center font-extrabold uppercase tracking-[-0.048em] text-[#f4f7fb]/90 leading-[0.86]"
                style={{
                  fontSize: 'clamp(3.35rem, 11.4vw, 10.2rem)',
                }}
              >
                <span>{hero.firstName}</span>
                <span className="text-[#d9e7f8]/82">{hero.lastName}</span>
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
                : undefined
            }
            className="relative z-20 flex items-end justify-center"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                opacity: { duration: 0.4, ease: 'easeOut' },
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
                className="h-[clamp(350px,58svh,580px)] w-auto max-w-none select-none object-contain object-bottom md:h-[clamp(410px,65vh,588px)]"
                style={{
                  filter:
                    'drop-shadow(0 0 28px rgba(114, 190, 248, 0.2)) drop-shadow(0 22px 38px rgba(3, 8, 18, 0.8))',
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Seamless bottom vignette fading lower suit smoothly into #060d1b */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-[38svh] min-h-[220px]"
          style={{
            background:
              'linear-gradient(to top, #060d1b 0%, rgba(6, 13, 27, 0.94) 34%, rgba(6, 13, 27, 0.56) 66%, rgba(6, 13, 27, 0) 100%)',
          }}
        />

        {/* Layer 3: Foreground main mission & primary CTA anchored cleanly over bottom fade */}
        <motion.div
          style={
            enableStickyScroll
              ? { y: foregroundY, opacity: foregroundOpacity }
              : undefined
          }
          className="relative z-30 -mt-12 w-full max-w-2xl px-5 sm:-mt-16"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <p className="max-w-xl text-base font-medium leading-relaxed text-[#eef4fc] sm:text-lg md:text-[19px]">
              {hero.mission[locale]}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                id="hero-cta-highlights"
                href="#highlights"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f7fb] px-5 py-2.5 text-sm font-semibold text-[#060d1b] shadow-[0_12px_30px_-10px_rgba(114,190,248,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ffffff]"
              >
                <span>{hero.primaryCta[locale]}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                id="hero-cta-cv"
                href={cvHref}
                download={contact.cvFilename}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0c1a34]/80 px-5 py-2.5 text-sm font-medium text-[#f4f7fb] backdrop-blur-md transition-colors hover:border-[#72bef8]/45 hover:bg-[#102243]"
              >
                <Download className="h-4 w-4 text-[#72bef8]" />
                <span>{hero.secondaryCta[locale]}</span>
              </a>
            </div>

            {/* Minimalist scroll hairline indicator */}
            <div className="mt-5 hidden items-center gap-2.5 sm:flex" aria-hidden="true">
              <span className="font-mono-label text-[10px] tracking-[0.24em] text-[#7c92ae] uppercase">
                {hero.scrollHint[locale]}
              </span>
              <span className="relative h-5 w-px overflow-hidden bg-white/15">
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-x-0 top-0 h-2.5 bg-[#72bef8]"
                  />
                )}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

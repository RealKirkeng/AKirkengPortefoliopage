import { useEffect, useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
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

  // Long multi-stage sticky scroll sequence (0 -> 1 before unpinning into Tidslinje)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    mass: 0.35,
    restDelta: 0.001,
  })

  // Mouse-reactive normalized coordinates ([-1, 1]) & spotlight percentages ([0, 100])
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(45)

  const smoothNormX = useSpring(normX, { stiffness: 75, damping: 22, mass: 0.4 })
  const smoothNormY = useSpring(normY, { stiffness: 75, damping: 22, mass: 0.4 })
  const smoothSpotX = useSpring(spotX, { stiffness: 85, damping: 24, mass: 0.45 })
  const smoothSpotY = useSpring(spotY, { stiffness: 85, damping: 24, mass: 0.45 })

  useEffect(() => {
    if (prefersReducedMotion) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const onPointerMove = (event: PointerEvent) => {
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      const nx = (event.clientX / vw) * 2 - 1
      const ny = (event.clientY / vh) * 2 - 1
      normX.set(Math.max(-1, Math.min(1, nx)))
      normY.set(Math.max(-1, Math.min(1, ny)))
      spotX.set((event.clientX / vw) * 100)
      spotY.set((event.clientY / vh) * 100)
    }

    const onLeave = () => {
      normX.set(0)
      normY.set(0)
      spotX.set(50)
      spotY.set(45)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [normX, normY, prefersReducedMotion, spotX, spotY])

  const spotlightGradient = useMotionTemplate`radial-gradient(640px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(108, 168, 230, 0.24) 0%, rgba(36, 84, 148, 0.11) 36%, transparent 72%)`
  const topoMouseX = useTransform(smoothNormX, [-1, 1], [-28, 28])
  const topoMouseY = useTransform(smoothNormY, [-1, 1], [-20, 20])
  const titleMouseX = useTransform(smoothNormX, [-1, 1], [12, -12])
  const titleMouseY = useTransform(smoothNormY, [-1, 1], [8, -8])
  const portraitMouseX = useTransform(smoothNormX, [-1, 1], [-6, 6])
  const portraitMouseY = useTransform(smoothNormY, [-1, 1], [-4, 4])

  // Act 1 (0 -> 0.38): Context/CTAs depart, ANDREAS/KIRKENG splits & curtain-wipes out, portrait advances
  const foregroundY = useTransform(smoothProgress, [0, 0.24], [0, -44])
  const foregroundOpacity = useTransform(smoothProgress, [0, 0.22], [1, 0])

  const firstNameX = useTransform(smoothProgress, [0.04, 0.36], ['0vw', '-11vw'])
  const lastNameX = useTransform(smoothProgress, [0.04, 0.36], ['0vw', '11vw'])
  const displayScale = useTransform(smoothProgress, [0.04, 0.38], [1, 1.12])
  const displayOpacity = useTransform(smoothProgress, [0.12, 0.38], [1, 0])
  const displayClipBottom = useTransform(smoothProgress, [0.10, 0.38], [0, 100])
  const displayClip = useMotionTemplate`inset(0% 0% ${displayClipBottom}% 0%)`

  const portraitScale = useTransform(smoothProgress, [0, 0.42, 0.66], [1, 1.13, 0.96])
  const portraitY = useTransform(smoothProgress, [0, 0.42, 0.66], [0, -24, 18])
  const portraitOpacity = useTransform(smoothProgress, [0.40, 0.64], [1, 0])

  // Act 2 (0.36 -> 0.92): Portrait recedes & masked manifesto reveals cleanly
  const actTwoY = useTransform(smoothProgress, [0.36, 0.54, 0.72, 0.92], [36, 0, 0, -34])
  const actTwoOpacity = useTransform(smoothProgress, [0.36, 0.52, 0.72, 0.90], [0, 1, 1, 0])
  const actTwoClipTop = useTransform(smoothProgress, [0.36, 0.54], [100, 0])
  const actTwoClipBottom = useTransform(smoothProgress, [0.74, 0.92], [0, 100])
  const actTwoClip = useMotionTemplate`inset(${actTwoClipTop}% 0% ${actTwoClipBottom}% 0%)`
  const actTwoSubOpacity = useTransform(smoothProgress, [0.42, 0.56, 0.72, 0.88], [0, 1, 1, 0])

  // Act 3 (0.58 -> 0.98): Rounded aperture wipe closing smoothly into Tidslinje
  const stageInsetX = useTransform(smoothProgress, [0.58, 0.96], [0, 5])
  const stageInsetTop = useTransform(smoothProgress, [0.58, 0.96], [0, 5])
  const stageInsetBottom = useTransform(smoothProgress, [0.58, 0.96], [0, 10])
  const stageRadius = useTransform(smoothProgress, [0.58, 0.96], [0, 28])
  const stageClip = useMotionTemplate`inset(${stageInsetTop}% ${stageInsetX}% ${stageInsetBottom}% ${stageInsetX}% round ${stageRadius}px)`
  const backdropOpacity = useTransform(smoothProgress, [0.68, 0.98], [1, 0])
  const backdropScale = useTransform(smoothProgress, [0, 1], [1, 1.08])

  const portraitSrc = assetUrl('portrait.png')
  const cvHref = assetUrl(contact.cvFilename)

  return (
    <section
      id="top"
      ref={heroRef}
      className={
        enableStickyScroll
          ? 'relative h-[245vh] md:h-[295vh]'
          : 'relative min-h-[100svh]'
      }
    >
      <div
        className={
          enableStickyScroll
            ? 'sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-12 pb-24 md:pt-14 md:pb-12'
            : 'relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden pt-14 pb-24'
        }
      >
        {/* Layer 0: Mouse-reactive parallax backdrop + cursor spotlight + Act 3 aperture mask */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={
            enableStickyScroll
              ? {
                  scale: backdropScale,
                  opacity: backdropOpacity,
                  clipPath: stageClip,
                }
              : { scale: 1, opacity: 1 }
          }
        >
          <TopographicBackdrop
            mouseX={prefersReducedMotion ? undefined : topoMouseX}
            mouseY={prefersReducedMotion ? undefined : topoMouseY}
          />
          {/* Ambient navy center backlight behind portrait */}
          <div
            className="absolute left-1/2 top-[52%] h-[460px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:w-[480px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(108, 168, 230, 0.18) 0%, rgba(26, 56, 98, 0.11) 48%, transparent 76%)',
            }}
          />
          {/* Direct cursor-tracking spotlight inside the Hero stage */}
          {!prefersReducedMotion && (
            <motion.div
              className="absolute inset-0"
              style={{ background: spotlightGradient }}
            />
          )}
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

        {/* Center-stage depth stack: Act 1 Display Split + Portrait + Act 2 Masked Manifesto */}
        <div className="pointer-events-none relative flex w-full flex-1 items-end justify-center">
          {/* Layer 1: Architectural display typography behind portrait with split & curtain mask */}
          <motion.div
            style={
              enableStickyScroll
                ? {
                    x: titleMouseX,
                    y: titleMouseY,
                    scale: displayScale,
                    opacity: displayOpacity,
                    clipPath: displayClip,
                  }
                : { x: 0, y: 0, scale: 1, opacity: 1 }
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
                <motion.span
                  style={enableStickyScroll ? { x: firstNameX } : undefined}
                >
                  {hero.firstName}
                </motion.span>
                <motion.span
                  style={enableStickyScroll ? { x: lastNameX } : undefined}
                  className="text-[#c8d4e3]/74"
                >
                  {hero.lastName}
                </motion.span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Layer 2: Centered transparent PNG portrait (zero CSS filter/mask-image for Safari) */}
          <motion.div
            style={
              enableStickyScroll
                ? {
                    x: portraitMouseX,
                    y: portraitMouseY,
                  }
                : { x: 0, y: 0 }
            }
            className="relative z-20 flex items-end justify-center"
          >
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
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Act 2 Stage: Masked scrollytelling manifesto emerging smoothly as portrait recedes */}
          {enableStickyScroll && (
            <div className="pointer-events-none absolute inset-0 z-25 flex flex-col items-center justify-center px-6 text-center">
              <motion.div
                style={{
                  y: actTwoY,
                  opacity: actTwoOpacity,
                  clipPath: actTwoClip,
                }}
                className="max-w-3xl"
              >
                <p
                  className="text-display font-medium text-[#eef1f6] leading-[1.12]"
                  style={{ fontSize: 'clamp(1.85rem, 4.6vw, 3.6rem)' }}
                >
                  {hero.actTwoTitle[locale]}
                </p>
              </motion.div>

              <motion.p
                style={{ opacity: actTwoSubOpacity }}
                className="mt-4 max-w-xl text-xs font-light tracking-[0.04em] text-[#8f98a6] sm:text-sm"
              >
                {hero.actTwoMeta[locale]}
              </motion.p>
            </div>
          )}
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

import { useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { portfolioContent, type Locale } from '../data/content'

interface AboutSectionProps {
  locale: Locale
}

interface ParallaxPhotoProps {
  id: string
  src: string
  alt: string
  caption: string
  objectPosition: string
  cutDirection: 'tl-br' | 'tr-bl'
  className?: string
}

const CLIP_PATHS = {
  'tl-br':
    'polygon(32px 0, 100% 0, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0 100%, 0 32px)',
  'tr-bl':
    'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))',
} as const

function ParallaxPhoto({
  id,
  src,
  alt,
  caption,
  objectPosition,
  cutDirection,
  className = '',
}: ParallaxPhotoProps) {
  const figureRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [tapped, setTapped] = useState(false)

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ['start end', 'end start'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  const imageY = useTransform(smoothScroll, [0, 1], [-16, 16])
  const clipPath = CLIP_PATHS[cutDirection]

  return (
    <motion.figure
      ref={figureRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {/* Outer clipped hairline shell matching the diagonal chamfer cut */}
      <div
        id={id}
        tabIndex={0}
        onClick={() => setTapped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setTapped((prev) => !prev)
          }
        }}
        style={{ clipPath }}
        className="group relative cursor-pointer bg-white/[0.11] p-px transition-colors duration-500 hover:bg-[#6ca8e6]/35 focus-visible:outline-none"
      >
        <div
          style={{ clipPath }}
          className="relative overflow-hidden bg-[#0b1019]"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageY, scale: 1.08 }}
          >
            <img
              src={src}
              alt={alt}
              decoding="async"
              className={`aspect-[4/3] w-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
            />
          </motion.div>

          {/* Darkening gradient overlay revealing on hover, focus, or tap */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070e]/92 via-[#050912]/48 to-[#050912]/18 transition-opacity duration-500 ${
              tapped
                ? 'opacity-100'
                : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
            }`}
          />

          {/* Caption inside the bottom of the photo, appearing smoothly on darken */}
          <figcaption
            className={`pointer-events-none absolute inset-x-0 bottom-0 px-7 pb-5 pt-10 text-xs font-light tracking-[0.02em] text-[#eef1f6] transition-all duration-400 ease-out sm:text-[13px] ${
              tapped
                ? 'translate-y-0 opacity-100'
                : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
            }`}
          >
            {caption}
          </figcaption>
        </div>
      </div>
    </motion.figure>
  )
}

export function AboutSection({ locale }: AboutSectionProps) {
  const { about } = portfolioContent
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="relative scroll-mt-12 border-t border-white/[0.07] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        {/* Minimal heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 sm:mb-20"
        >
          <h2 className="text-display text-3xl font-medium text-[#eef1f6] sm:text-4xl">
            {about.heading[locale]}
          </h2>
          <p className="mt-2.5 text-sm font-normal text-[#8f98a6]">
            {about.subheading[locale]}
          </p>
        </motion.div>

        {/* Asymmetric 2-Row Editorial Checkerboard (7/5 then 5/7) */}
        <div className="grid grid-cols-1 items-center gap-y-16 gap-x-10 lg:grid-cols-12 lg:gap-y-24 lg:gap-x-14">
          {/* Row 1, Left (7 cols): Open editorial bio */}
          <article className="max-w-xl space-y-6 lg:col-span-7">
            {about.bioParagraphs[locale].map((paragraph, index) => (
              <motion.p
                key={index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.72,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-base font-normal leading-[1.85] text-[#c8d1dc] sm:text-[17px]"
              >
                {paragraph}
              </motion.p>
            ))}
          </article>

          {/* Row 1, Right (5 cols): MOWI photo with top-left/bottom-right bevel cut & hover caption */}
          <ParallaxPhoto
            id="about-photo-mowi"
            src={about.photos.mowi.src}
            alt={about.photos.mowi.alt[locale]}
            caption={about.photos.mowi.caption[locale]}
            objectPosition="object-[64%_20%]"
            cutDirection="tl-br"
            className="lg:col-span-5"
          />

          {/* Row 2, Left (5 cols): VOLUM photo with top-right/bottom-left bevel cut & hover caption */}
          <ParallaxPhoto
            id="about-photo-volum"
            src={about.photos.volum.src}
            alt={about.photos.volum.alt[locale]}
            caption={about.photos.volum.caption[locale]}
            objectPosition="object-[52%_28%]"
            cutDirection="tr-bl"
            className="lg:col-span-5"
          />

          {/* Row 2, Right (7 cols): Key-facts table with individual row lighting on hover */}
          <div className="lg:col-span-7">
            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {about.facts.map((fact, idx) => (
                <motion.div
                  key={idx}
                  id={`about-fact-row-${idx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative -mx-3 grid cursor-pointer grid-cols-1 gap-1.5 rounded-md px-3 py-4 transition-all duration-250 hover:bg-[#6ca8e6]/[0.07] sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-0 top-2.5 w-[2px] rounded-full bg-[#6ca8e6] opacity-0 transition-opacity duration-250 group-hover:opacity-100"
                  />

                  <dt className="pl-2 text-xs font-light tracking-[0.02em] text-[#7c8798] transition-colors duration-250 group-hover:text-[#6ca8e6] sm:col-span-4">
                    {fact.label[locale]}
                  </dt>
                  <dd className="flex items-center justify-between gap-3 pl-2 text-sm font-normal text-[#eef1f6] transition-colors duration-250 group-hover:text-white sm:col-span-8 sm:pl-0">
                    <span>{fact.value[locale]}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#6ca8e6] opacity-0 transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-80"
                    />
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

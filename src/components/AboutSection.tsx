import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { portfolioContent, type Locale } from '../data/content'

interface AboutSectionProps {
  locale: Locale
}

interface ParallaxPhotoProps {
  src: string
  alt: string
  caption: string
  objectPosition: string
  className?: string
}

function ParallaxPhoto({
  src,
  alt,
  caption,
  objectPosition,
  className = '',
}: ParallaxPhotoProps) {
  const figureRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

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

  return (
    <motion.figure
      ref={figureRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <div className="group overflow-hidden rounded-md border border-white/[0.08] bg-[#0b1019]">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: imageY, scale: 1.08 }}
        >
          <img
            src={src}
            alt={alt}
            decoding="async"
            className={`aspect-[4/3] w-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
          />
        </motion.div>
      </div>
      <figcaption className="mt-3 text-xs font-light tracking-[0.02em] text-[#8f98a6]">
        {caption}
      </figcaption>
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

        {/* Asymmetric 2-Row Editorial Checkerboard (7/5 then 5/7, open typography) */}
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

          {/* Row 1, Right (5 cols): MOWI presentation photo with scroll parallax */}
          <ParallaxPhoto
            src={about.photos.mowi.src}
            alt={about.photos.mowi.alt[locale]}
            caption={about.photos.mowi.caption[locale]}
            objectPosition="object-[64%_20%]"
            className="lg:col-span-5"
          />

          {/* Row 2, Left (5 cols): VOLUM conference photo with scroll parallax */}
          <ParallaxPhoto
            src={about.photos.volum.src}
            alt={about.photos.volum.alt[locale]}
            caption={about.photos.volum.caption[locale]}
            objectPosition="object-[52%_28%]"
            className="lg:col-span-5"
          />

          {/* Row 2, Right (7 cols): Flat hairline key-facts list with staggered scroll reveal */}
          <div className="lg:col-span-7">
            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {about.facts.map((fact, idx) => (
                <motion.div
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-xs font-light tracking-[0.02em] text-[#7c8798] sm:col-span-4">
                    {fact.label[locale]}
                  </dt>
                  <dd className="text-sm font-normal text-[#eef1f6] sm:col-span-8">
                    {fact.value[locale]}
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

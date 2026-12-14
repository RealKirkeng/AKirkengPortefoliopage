import { motion, useReducedMotion } from 'framer-motion'
import { portfolioContent, type Locale } from '../data/content'

interface AboutSectionProps {
  locale: Locale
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 sm:mb-20"
        >
          <h2 className="text-display text-3xl font-semibold text-[#eef1f6] sm:text-4xl">
            {about.heading[locale]}
          </h2>
          <p className="mt-2.5 text-sm text-[#8f98a6]">
            {about.subheading[locale]}
          </p>
        </motion.div>

        {/* Asymmetric 2-Row Editorial Checkerboard (7/5 then 5/7, cardless open typography) */}
        <div className="grid grid-cols-1 items-center gap-y-16 gap-x-10 lg:grid-cols-12 lg:gap-y-24 lg:gap-x-14">
          {/* Row 1, Left (7 cols): Open editorial bio */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl space-y-6 lg:col-span-7"
          >
            {about.bioParagraphs[locale].map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-[1.85] text-[#c8d1dc] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </motion.article>

          {/* Row 1, Right (5 cols): MOWI presentation photo */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group overflow-hidden rounded-md border border-white/[0.08] bg-[#0b1019]">
              <img
                src={about.photos.mowi.src}
                alt={about.photos.mowi.alt[locale]}
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[64%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#8f98a6]">
              {about.photos.mowi.caption[locale]}
            </figcaption>
          </motion.figure>

          {/* Row 2, Left (5 cols): VOLUM conference photo */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group overflow-hidden rounded-md border border-white/[0.08] bg-[#0b1019]">
              <img
                src={about.photos.volum.src}
                alt={about.photos.volum.alt[locale]}
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[52%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#8f98a6]">
              {about.photos.volum.caption[locale]}
            </figcaption>
          </motion.figure>

          {/* Row 2, Right (7 cols): Flat Swiss hairline key-facts list (zero pill clouds) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {about.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="text-xs font-medium text-[#7c8798] sm:col-span-4">
                    {fact.label[locale]}
                  </dt>
                  <dd className="text-sm text-[#eef1f6] sm:col-span-8">
                    {fact.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

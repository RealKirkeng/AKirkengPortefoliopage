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
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono-label text-xs tracking-[0.2em] text-[#d2c2aa] uppercase">
            {about.eyebrow[locale]}
          </p>
          <h2 className="text-display mt-3 text-3xl font-bold text-[#f4f7fb] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            {about.heading[locale]}
          </h2>
        </motion.div>

        {/* Asymmetric 2-Row Bento Checkerboard (7/5 then 5/7) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Row 1, Left (7 cols): Personal Editorial Bio */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="surface-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="font-mono-label text-[11px] tracking-[0.16em] text-[#72bef8] uppercase">
                {about.bioTitle[locale]}
              </p>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#cfdcef] sm:text-base">
                {about.bioParagraphs[locale].map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Subtle origin indicator line at bottom */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <span className="font-mono-label text-[11px] tracking-[0.14em] text-[#8ba1bd] uppercase">
                NÆRBØ · ROGALAND
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-white/10 via-[#72bef8]/30 to-[#d2c2aa]/25"
              />
              <span className="font-mono-label text-[11px] tracking-[0.14em] text-[#d2c2aa] uppercase">
                KRISTIANSAND · AGDER
              </span>
            </div>
          </motion.article>

          {/* Row 1, Right (5 cols): Presentation Photo (MOWI ICC) */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group hairline-border relative min-h-[300px] overflow-hidden rounded-3xl bg-[#091428] sm:min-h-[340px] lg:col-span-5"
          >
            <img
              src={about.photos.mowi.src}
              alt={about.photos.mowi.alt[locale]}
              decoding="async"
              className="h-full w-full object-cover object-[64%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(6, 13, 27, 0.92) 0%, rgba(6, 13, 27, 0.42) 38%, rgba(6, 13, 27, 0.08) 100%)',
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#72bef8] uppercase">
                {about.photos.mowi.eyebrow[locale]}
              </p>
              <p className="mt-1 text-sm font-medium text-[#f4f7fb]">
                {about.photos.mowi.caption[locale]}
              </p>
            </figcaption>
          </motion.figure>

          {/* Row 2, Left (5 cols): Conference Photo (VOLUM Kristiansand) */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="group hairline-border relative min-h-[300px] overflow-hidden rounded-3xl bg-[#091428] sm:min-h-[340px] lg:col-span-5"
          >
            <img
              src={about.photos.volum.src}
              alt={about.photos.volum.alt[locale]}
              decoding="async"
              className="h-full w-full object-cover object-[52%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(6, 13, 27, 0.92) 0%, rgba(6, 13, 27, 0.42) 38%, rgba(6, 13, 27, 0.08) 100%)',
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#d2c2aa] uppercase">
                {about.photos.volum.eyebrow[locale]}
              </p>
              <p className="mt-1 text-sm font-medium text-[#f4f7fb]">
                {about.photos.volum.caption[locale]}
              </p>
            </figcaption>
          </motion.figure>

          {/* Row 2, Right (7 cols): Flat Typographic Key Facts & Skills (no nested rounded cards) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="surface-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="font-mono-label text-[11px] tracking-[0.16em] text-[#d2c2aa] uppercase">
                {about.factsTitle[locale]}
              </p>

              {/* Clean typographic key/value grid */}
              <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {about.facts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="border-b border-white/[0.07] pb-3.5"
                  >
                    <dt className="font-mono-label text-[10px] tracking-[0.14em] text-[#7c92ae] uppercase">
                      {fact.label[locale]}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#f4f7fb]">
                      {fact.value[locale]}
                    </dd>
                    {fact.subvalue && (
                      <dd className="mt-0.5 text-xs text-[#8ba1bd]">
                        {fact.subvalue[locale]}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>

              {/* Competencies */}
              <div className="mt-6">
                <p className="font-mono-label text-[10px] tracking-[0.14em] text-[#7c92ae] uppercase">
                  {about.competenciesLabel[locale]}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {about.competencies[locale].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#72bef8]/20 bg-[#72bef8]/[0.07] px-3 py-1 text-xs font-medium text-[#dcebfb]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="mt-5">
                <p className="font-mono-label text-[10px] tracking-[0.14em] text-[#7c92ae] uppercase">
                  {about.interestsLabel[locale]}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {about.interests[locale].map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[#d2c2aa]/22 bg-[#d2c2aa]/[0.07] px-3 py-1 text-xs font-medium text-[#eadfce]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

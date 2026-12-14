import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'
import { HighlightModal } from './HighlightModal'
import { HighlightsTimeline } from './HighlightsTimeline'

interface HighlightsSectionProps {
  locale: Locale
}

export function HighlightsSection({ locale }: HighlightsSectionProps) {
  const { highlightsSection, highlights } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const [selectedItem, setSelectedItem] = useState<HighlightItem | null>(null)

  return (
    <section
      id="highlights"
      className="relative scroll-mt-12 py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 sm:mb-16"
        >
          <h2 className="text-display text-3xl font-semibold text-[#eef1f6] sm:text-4xl">
            {highlightsSection.heading[locale]}
          </h2>
          <p className="mt-2.5 text-sm text-[#8f98a6]">
            {highlightsSection.hint[locale]}
          </p>
        </motion.div>

        <HighlightsTimeline
          items={highlights}
          locale={locale}
          onSelect={setSelectedItem}
        />
      </div>

      <HighlightModal
        item={selectedItem}
        locale={locale}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  )
}

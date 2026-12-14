import { useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'
import { HighlightModal } from './HighlightModal'
import { HighlightsTimeline } from './HighlightsTimeline'

interface HighlightsSectionProps {
  locale: Locale
}

export function HighlightsSection({ locale }: HighlightsSectionProps) {
  const { highlightsSection, highlights } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const headerRef = useRef<HTMLDivElement | null>(null)
  const [selectedItem, setSelectedItem] = useState<HighlightItem | null>(null)

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start 98%', 'start 72%'],
  })

  const smoothHeader = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  })

  const headerY = useTransform(smoothHeader, [0, 1], [32, 0])
  const headerOpacity = useTransform(smoothHeader, [0, 1], [0, 1])

  return (
    <section
      id="highlights"
      className="relative -mt-20 scroll-mt-12 pt-24 pb-28 sm:-mt-28 sm:pt-32 sm:pb-36 lg:pt-40 lg:pb-44"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        <div ref={headerRef} className="mb-14 sm:mb-16">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: headerY, opacity: headerOpacity }
            }
          >
            <h2 className="text-display text-3xl font-medium text-[#eef1f6] sm:text-4xl">
              {highlightsSection.heading[locale]}
            </h2>
            <p className="mt-2.5 text-sm font-normal text-[#8f98a6]">
              {highlightsSection.hint[locale]}
            </p>
          </motion.div>
        </div>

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

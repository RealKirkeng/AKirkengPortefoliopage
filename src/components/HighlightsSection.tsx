import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'
import { HighlightModal } from './HighlightModal'
import { HighlightsBento } from './HighlightsBento'
import { HighlightsTimeline } from './HighlightsTimeline'

export type HighlightsViewMode = 'both' | 'bento' | 'timeline'

interface HighlightsSectionProps {
  locale: Locale
}

export function HighlightsSection({ locale }: HighlightsSectionProps) {
  const { highlightsSection, highlights } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const [viewMode, setViewMode] = useState<HighlightsViewMode>('both')
  const [selectedItem, setSelectedItem] = useState<HighlightItem | null>(null)

  const modes: { key: HighlightsViewMode; label: string }[] = [
    { key: 'both', label: highlightsSection.viewModes.both[locale] },
    { key: 'bento', label: highlightsSection.viewModes.bento[locale] },
    { key: 'timeline', label: highlightsSection.viewModes.timeline[locale] },
  ]

  return (
    <section
      id="highlights"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Comparison View Switcher */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#72bef8] uppercase">
              {highlightsSection.eyebrow[locale]}
            </p>
            <h2 className="text-display mt-3 text-3xl font-bold text-[#f4f7fb] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {highlightsSection.heading[locale]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#98abc4]">
              {highlightsSection.subtitle[locale]}
            </p>
          </div>

          {/* Segmented control: Begge | Bento | Tidslinje */}
          <div
            role="group"
            aria-label={
              locale === 'no' ? 'Visningsformat for høydepunkter' : 'Highlights view layout'
            }
            className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/12 bg-[#0b162b]/90 p-1"
          >
            {modes.map((mode) => {
              const active = viewMode === mode.key
              return (
                <button
                  key={mode.key}
                  type="button"
                  id={`highlights-mode-${mode.key}`}
                  onClick={() => setViewMode(mode.key)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 font-mono-label text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#72bef8]/18 text-[#f4f7fb] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                      : 'text-[#8ea3be] hover:text-[#f4f7fb]'
                  }`}
                >
                  {mode.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Variant A: Bento Grid */}
        {(viewMode === 'both' || viewMode === 'bento') && (
          <div className="mt-12">
            {viewMode === 'both' && (
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
                <span className="font-mono-label text-xs tracking-[0.14em] text-[#d2c2aa] uppercase">
                  {highlightsSection.variantLabels.bentoEyebrow[locale]}
                </span>
                <span className="text-xs text-[#7c92ae]">
                  {highlightsSection.variantLabels.bentoNote[locale]}
                </span>
              </div>
            )}
            <HighlightsBento
              items={highlights}
              locale={locale}
              onSelect={setSelectedItem}
            />
          </div>
        )}

        {/* Variant B: Animated Vertical Timeline */}
        {(viewMode === 'both' || viewMode === 'timeline') && (
          <div className={viewMode === 'both' ? 'mt-16 sm:mt-20' : 'mt-12'}>
            {viewMode === 'both' && (
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
                <span className="font-mono-label text-xs tracking-[0.14em] text-[#72bef8] uppercase">
                  {highlightsSection.variantLabels.timelineEyebrow[locale]}
                </span>
                <span className="text-xs text-[#7c92ae]">
                  {highlightsSection.variantLabels.timelineNote[locale]}
                </span>
              </div>
            )}
            <HighlightsTimeline
              items={highlights}
              locale={locale}
              onSelect={setSelectedItem}
            />
          </div>
        )}
      </div>

      <HighlightModal
        item={selectedItem}
        locale={locale}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  )
}

import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'

interface HighlightModalProps {
  item: HighlightItem | null
  locale: Locale
  onClose: () => void
}

export function HighlightModal({ item, locale, onClose }: HighlightModalProps) {
  const prefersReducedMotion = useReducedMotion()
  const { highlightsSection } = portfolioContent

  useEffect(() => {
    if (!item) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${item.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070b]/82 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/12 bg-[#0e121a] p-6 shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-label text-xs font-light text-[#6ca8e6]">
                  {item.period[locale]} · {item.location[locale]}
                </p>
                <h3
                  id={`modal-title-${item.id}`}
                  className="text-display mt-2 text-2xl font-medium text-[#eef1f6] sm:text-3xl"
                >
                  {item.title[locale]}
                </h3>
                <p className="mt-1 text-sm font-normal text-[#8f98a6]">
                  {item.organization[locale]}
                </p>
              </div>

              <button
                type="button"
                id="modal-close-button"
                onClick={onClose}
                aria-label={highlightsSection.closeModal[locale]}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/[0.03] font-light text-[#cfd6e2] transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key metric row */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-y border-white/[0.08] py-4">
              <span className="text-display tabular-nums text-2xl font-medium text-[#eef1f6]">
                {item.metric[locale]}
              </span>
              <span className="text-xs font-light text-[#8f98a6]">
                {item.metricLabel[locale]}
              </span>
            </div>

            <p className="mt-5 text-[15px] font-normal leading-relaxed text-[#cfd6e2]">
              {item.summary[locale]}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-medium tracking-wide text-[#8f98a6]">
                {highlightsSection.modalKeyTakeaways[locale]}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {item.details[locale].map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#b9c2cf]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6ca8e6]"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4">
              {item.tags[locale].map((tag) => (
                <span
                  key={tag}
                  className="font-mono-label text-[11px] font-light text-[#7c8798]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

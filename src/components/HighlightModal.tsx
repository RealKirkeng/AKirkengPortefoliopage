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
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030812]/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className={`font-mono-label text-[11px] tracking-[0.18em] uppercase ${
                    item.accent === 'sand' ? 'text-[#d2c2aa]' : 'text-[#72bef8]'
                  }`}
                >
                  {item.category[locale]}
                </p>
                <h3
                  id={`modal-title-${item.id}`}
                  className="text-display mt-2 text-2xl font-bold text-[#f4f7fb] sm:text-3xl"
                >
                  {item.title[locale]}
                </h3>
                <p className="mt-1.5 text-sm text-[#98abc4]">
                  {item.organization[locale]} · {item.location[locale]}
                </p>
              </div>

              <button
                type="button"
                id="modal-close-button"
                onClick={onClose}
                aria-label={highlightsSection.closeModal[locale]}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#dbe7f6] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key metric & period strip */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-y border-white/10 py-4">
              <div className="flex items-baseline gap-3">
                <span
                  className={`text-display tabular-nums text-3xl font-extrabold sm:text-4xl ${
                    item.accent === 'sand' ? 'text-[#d2c2aa]' : 'text-[#72bef8]'
                  }`}
                >
                  {item.metric[locale]}
                </span>
                <span className="text-sm text-[#98abc4]">
                  {item.metricLabel[locale]}
                </span>
              </div>
              <span className="font-mono-label text-xs text-[#98abc4]">
                {item.period[locale]}
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#e3ecf7]">
              {item.summary[locale]}
            </p>

            {/* Key details */}
            <div className="mt-6">
              <h4 className="font-mono-label text-[11px] tracking-[0.16em] text-[#7c92ae] uppercase">
                {highlightsSection.modalKeyTakeaways[locale]}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {item.details[locale].map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#c3d2e6]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        item.accent === 'sand' ? 'bg-[#d2c2aa]' : 'bg-[#72bef8]'
                      }`}
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clean tags */}
            <div className="mt-7 flex flex-wrap gap-2">
              {item.tags[locale].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-label text-[11px] text-[#b4c4d9]"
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

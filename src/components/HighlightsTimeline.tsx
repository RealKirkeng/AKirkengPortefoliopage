import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'

interface HighlightsTimelineProps {
  items: HighlightItem[]
  locale: Locale
}

export function HighlightsTimeline({ items, locale }: HighlightsTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const { highlightsSection } = portfolioContent

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 70%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  })

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      {/* Subtle static track */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[5px] top-8 w-px bg-white/10"
      />

      {/* Animated scroll-progress spine */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleY, originY: 0 }}
        className="absolute bottom-8 left-[5px] top-8 w-px bg-[#6ca8e6]"
      />

      <div className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
        {items.map((item, idx) => {
          const isExpanded = expandedId === item.id

          return (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative transition-colors duration-300 ${
                isExpanded ? 'bg-white/[0.02]' : ''
              }`}
            >
              {/* Minimal timeline node dot */}
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`absolute -left-[32px] top-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border bg-[#0a0d12] transition-all duration-300 sm:-left-[48px] ${
                  isExpanded
                    ? 'scale-125 border-[#6ca8e6] ring-4 ring-[#6ca8e6]/20'
                    : 'border-[#6ca8e6]/65'
                }`}
              >
                <span className="h-1 w-1 rounded-full bg-[#6ca8e6]" />
              </motion.span>

              <button
                type="button"
                id={`timeline-card-${item.id}`}
                aria-expanded={isExpanded}
                aria-controls={`timeline-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="group -mx-4 flex w-[calc(100%+2rem)] cursor-pointer flex-col gap-3 rounded-md px-4 py-8 text-left transition-colors duration-300 hover:bg-white/[0.02] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-9"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono-label text-xs font-light text-[#6ca8e6]">
                      {item.period[locale]}
                    </span>
                    <span className="text-xs text-[#5d6675]">·</span>
                    <span className="text-xs font-normal text-[#8f98a6]">
                      {item.organization[locale]}
                    </span>
                  </div>

                  <h3 className="text-display mt-2 text-xl font-medium text-[#eef1f6] transition-colors group-hover:text-white sm:text-[22px]">
                    {item.title[locale]}
                  </h3>

                  <p className="mt-2 max-w-xl text-sm font-normal leading-relaxed text-[#9ca5b3]">
                    {item.summary[locale]}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3 self-start pt-1 sm:self-center">
                  <span className="font-mono-label tabular-nums text-xs font-light text-[#cfd6e2]">
                    {item.metric[locale]}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-all duration-300 ${
                      isExpanded
                        ? 'rotate-180 text-[#6ca8e6]'
                        : 'text-[#5d6675] group-hover:text-[#6ca8e6]'
                    }`}
                  />
                </div>
              </button>

              {/* Smooth inline accordion expansion */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={`timeline-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`timeline-card-${item.id}`}
                    initial={
                      prefersReducedMotion ? false : { height: 0, opacity: 0 }
                    }
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { height: 0, opacity: 0 }
                    }
                    transition={{
                      height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.26, ease: 'easeOut' },
                    }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/[0.07] pb-8 pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-light text-[#7c8798]">
                        <span>{highlightsSection.modalKeyTakeaways[locale]}</span>
                        <span>
                          {item.location[locale]} · {item.metricLabel[locale]}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {item.details[locale].map((detail, detailIdx) => (
                          <li
                            key={detailIdx}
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

                      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                        {item.tags[locale].map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-label text-[11px] font-light text-[#7c8798]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

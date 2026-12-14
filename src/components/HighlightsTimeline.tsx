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

      <div className="space-y-3 border-t border-white/[0.07] pt-3">
        {items.map((item, idx) => {
          const isExpanded = expandedId === item.id
          const isNextExpanded =
            idx + 1 < items.length && expandedId === items[idx + 1].id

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
              className="relative"
            >
              {/* Minimal timeline node dot aligned accurately with vertical spine */}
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
                className={`absolute -left-[31.5px] top-9 flex h-2.5 w-2.5 items-center justify-center rounded-full border bg-[#0a0d12] transition-all duration-300 sm:-left-[47.5px] ${
                  isExpanded
                    ? 'scale-125 border-[#6ca8e6] ring-4 ring-[#6ca8e6]/25'
                    : 'border-[#6ca8e6]/65'
                }`}
              >
                <span className="h-1 w-1 rounded-full bg-[#6ca8e6]" />
              </motion.span>

              {/* Unified wrapper giving identical width and alignment for header + expanded content */}
              <div
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#6ca8e6]/25 bg-[#0d1422]/75 shadow-[0_18px_42px_-24px_rgba(108,168,230,0.28)]'
                    : 'border-transparent bg-transparent hover:border-white/[0.06] hover:bg-white/[0.025]'
                }`}
              >
                <button
                  type="button"
                  id={`timeline-card-${item.id}`}
                  aria-expanded={isExpanded}
                  aria-controls={`timeline-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="group flex w-full cursor-pointer flex-col gap-3 px-5 py-6 text-left sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6 sm:py-7"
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
                      className={`h-4 w-4 transition-transform duration-300 ease-out ${
                        isExpanded
                          ? 'rotate-180 text-[#6ca8e6]'
                          : 'text-[#5d6675] group-hover:translate-y-0.5 group-hover:text-[#6ca8e6]'
                      }`}
                    />
                  </div>
                </button>

                {/* Smooth inline accordion expansion inside the same container */}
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
                        height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.28, ease: 'easeOut' },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-7 pt-1 sm:px-6 sm:pb-8">
                        <div className="border-t border-white/[0.07] pt-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-light text-[#7c8798]">
                            <span>{highlightsSection.modalKeyTakeaways[locale]}</span>
                            <span>
                              {item.location[locale]} · {item.metricLabel[locale]}
                            </span>
                          </div>

                          <ul className="mt-4 space-y-2.5">
                            {item.details[locale].map((detail, detailIdx) => (
                              <motion.li
                                key={detailIdx}
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, y: 8 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.34,
                                  delay: prefersReducedMotion
                                    ? 0
                                    : 0.06 + detailIdx * 0.045,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="flex items-start gap-3 text-sm font-normal leading-relaxed text-[#b9c2cf]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6ca8e6]"
                                />
                                <span>{detail}</span>
                              </motion.li>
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
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtle bottom separator fading out cleanly when adjacent to an expanded row */}
              {idx < items.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`mx-5 mt-3 h-px bg-white/[0.06] transition-opacity duration-300 sm:mx-6 ${
                    isExpanded || isNextExpanded ? 'opacity-0' : 'opacity-100'
                  }`}
                />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

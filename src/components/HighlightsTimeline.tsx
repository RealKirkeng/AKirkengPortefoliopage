import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'

interface HighlightsTimelineProps {
  items: HighlightItem[]
  locale: Locale
  onSelect: (item: HighlightItem) => void
}

export function HighlightsTimeline({
  items,
  locale,
  onSelect,
}: HighlightsTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-11">
      {/* Static muted track */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-white/10 sm:left-[17px]"
      />

      {/* Animated scroll-progress line */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleY, originY: 0 }}
        className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#72bef8] via-[#9fd4fb] to-[#d2c2aa] sm:left-[17px]"
      />

      <div className="space-y-4 sm:space-y-5">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.48,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Milestone dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-[#060d1b] sm:-left-[32px] sm:h-4 sm:w-4 ${
                item.accent === 'sand'
                  ? 'border-[#d2c2aa]/70'
                  : 'border-[#72bef8]/80'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.accent === 'sand' ? 'bg-[#d2c2aa]' : 'bg-[#72bef8]'
                }`}
              />
            </span>

            <button
              type="button"
              id={`timeline-card-${item.id}`}
              onClick={() => onSelect(item)}
              className="group surface-glass surface-glass-interactive flex w-full flex-col gap-4 rounded-2xl p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono-label text-[11px] text-[#72bef8]">
                    {item.period[locale]}
                  </span>
                  <span aria-hidden="true" className="text-[#4a6280]">
                    ·
                  </span>
                  <span className="font-mono-label text-[11px] tracking-[0.12em] text-[#8ba1bd] uppercase">
                    {item.category[locale]}
                  </span>
                </div>

                <h3 className="text-display mt-2 text-lg font-bold text-[#f4f7fb] sm:text-xl">
                  {item.title[locale]}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#8ba1bd]">
                  {item.organization[locale]} · {item.location[locale]}
                </p>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#b7c7dc]">
                  {item.summary[locale]}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-5 border-t border-white/[0.07] pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 sm:text-right">
                <div>
                  <div
                    className={`text-display tabular-nums text-xl font-extrabold sm:text-2xl ${
                      item.accent === 'sand' ? 'text-[#d2c2aa]' : 'text-[#72bef8]'
                    }`}
                  >
                    {item.metric[locale]}
                  </div>
                  <div className="font-mono-label text-[10px] tracking-[0.1em] text-[#7c92ae] uppercase">
                    {item.metricLabel[locale]}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#dbe7f6] transition-transform duration-200 group-hover:translate-x-0.5">
                  <span>{portfolioContent.highlightsSection.readMore[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#72bef8]" />
                </span>
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

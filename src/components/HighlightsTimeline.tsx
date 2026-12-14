import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { type HighlightItem, type Locale } from '../data/content'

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
    offset: ['start 78%', 'end 72%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  })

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
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Minimal timeline node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[32px] top-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-[#6ca8e6]/65 bg-[#0a0d12] sm:-left-[48px]"
            >
              <span className="h-1 w-1 rounded-full bg-[#6ca8e6]" />
            </span>

            <button
              type="button"
              id={`timeline-card-${item.id}`}
              onClick={() => onSelect(item)}
              className="group -mx-4 flex w-[calc(100%+2rem)] cursor-pointer flex-col gap-3 rounded-md px-4 py-8 text-left transition-colors duration-200 hover:bg-white/[0.02] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-9"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono-label text-xs text-[#6ca8e6]">
                    {item.period[locale]}
                  </span>
                  <span className="text-xs text-[#5d6675]">·</span>
                  <span className="text-xs text-[#8f98a6]">
                    {item.organization[locale]}
                  </span>
                </div>

                <h3 className="text-display mt-2 text-xl font-semibold text-[#eef1f6] transition-colors group-hover:text-white sm:text-[22px]">
                  {item.title[locale]}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9ca5b3]">
                  {item.summary[locale]}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 self-start pt-1 sm:self-center">
                <span className="font-mono-label tabular-nums text-xs font-medium text-[#cfd6e2]">
                  {item.metric[locale]}
                </span>
                <ArrowRight className="h-4 w-4 text-[#5d6675] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#6ca8e6]" />
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

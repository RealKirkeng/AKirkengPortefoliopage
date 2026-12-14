import { useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { portfolioContent, type HighlightItem, type Locale } from '../data/content'

interface HighlightsBentoProps {
  items: HighlightItem[]
  locale: Locale
  onSelect: (item: HighlightItem) => void
}

function BentoCard({
  item,
  index,
  locale,
  onSelect,
}: {
  item: HighlightItem
  index: number
  locale: Locale
  onSelect: (item: HighlightItem) => void
}) {
  const prefersReducedMotion = useReducedMotion()
  const [spotlight, setSpotlight] = useState({ x: 50, y: 20, active: false })

  const spanClass =
    item.span === 'wide'
      ? 'lg:col-span-7'
      : item.span === 'medium'
        ? 'lg:col-span-5'
        : 'lg:col-span-6'

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y, active: true })
  }

  return (
    <motion.button
      type="button"
      id={`bento-card-${item.id}`}
      onClick={() => onSelect(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.52,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${spanClass} group surface-glass surface-glass-interactive relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-left sm:p-7`}
    >
      {/* Subtle interactive cursor spotlight inside card surface (no colored border glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background:
            item.accent === 'sand'
              ? `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(210, 194, 170, 0.11), transparent 65%)`
              : `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(114, 190, 248, 0.12), transparent 65%)`,
        }}
      />

      <div className="relative z-10 w-full">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-[11px] tracking-[0.16em] text-[#8ba1bd] uppercase">
            {item.category[locale]}
          </span>
          <span className="font-mono-label text-[11px] text-[#7c92ae]">
            {item.period[locale]}
          </span>
        </div>

        {/* Key Metric + Title */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <h3 className="text-display text-xl font-bold text-[#f4f7fb] sm:text-2xl">
              {item.title[locale]}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#8ba1bd]">
              {item.organization[locale]}
            </p>
          </div>

          <div className="shrink-0 sm:text-right">
            <div
              className={`text-display tabular-nums text-2xl font-extrabold sm:text-3xl ${
                item.accent === 'sand' ? 'text-[#d2c2aa]' : 'text-[#72bef8]'
              }`}
            >
              {item.metric[locale]}
            </div>
            <div className="font-mono-label text-[10px] tracking-[0.12em] text-[#7c92ae] uppercase">
              {item.metricLabel[locale]}
            </div>
          </div>
        </div>

        {/* Summary */}
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#b7c7dc] sm:text-[15px]">
          {item.summary[locale]}
        </p>
      </div>

      {/* Bottom tags & inspect action */}
      <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {item.tags[locale].slice(0, item.span === 'medium' ? 2 : 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 font-mono-label text-[10px] text-[#9bb0c9]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-[#e5effa] transition-transform duration-200 group-hover:translate-x-0.5">
          <span>{portfolioContent.highlightsSection.readMore[locale]}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#72bef8]" />
        </span>
      </div>
    </motion.button>
  )
}

export function HighlightsBento({ items, locale, onSelect }: HighlightsBentoProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
      {items.map((item, idx) => (
        <BentoCard
          key={item.id}
          item={item}
          index={idx}
          locale={locale}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

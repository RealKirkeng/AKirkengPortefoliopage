import { ArrowUp } from 'lucide-react'
import { portfolioContent, type Locale } from '../data/content'

interface FooterProps {
  locale: Locale
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ locale }: FooterProps) {
  const { footer } = portfolioContent
  const year = CURRENT_YEAR

  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[#7c92ae] sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-[#b4c4d9]">
            © {year} {footer.name}
          </span>
          <span aria-hidden="true" className="text-[#4a6280]">
            ·
          </span>
          <span className="font-mono-label text-[11px]">
            {footer.location} · {footer.coordinates}
          </span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono-label text-[11px] tracking-[0.12em] text-[#98abc4] uppercase transition-colors hover:text-[#f4f7fb]"
        >
          <span>{footer.backToTop[locale]}</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#72bef8]" />
        </a>
      </div>
    </footer>
  )
}

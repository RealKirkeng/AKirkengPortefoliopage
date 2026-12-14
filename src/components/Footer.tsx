import { portfolioContent, type Locale } from '../data/content'

interface FooterProps {
  locale: Locale
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ locale }: FooterProps) {
  const { footer } = portfolioContent

  return (
    <footer className="relative z-10 border-t border-white/[0.07] pt-8 pb-20 md:pb-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-6 text-xs font-light text-[#697383] sm:flex-row sm:items-center sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        <span>
          © {CURRENT_YEAR} {footer.name}
        </span>
        <span className="font-mono-label text-[11px] font-light">
          {locale === 'no' ? footer.location : `${footer.location}, Norway`} ·{' '}
          {footer.coordinates}
        </span>
      </div>
    </footer>
  )
}

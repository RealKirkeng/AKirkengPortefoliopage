import { portfolioContent } from '../data/content'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { footer } = portfolioContent

  return (
    <footer className="relative z-10 border-t border-white/[0.07] pt-8 pb-20 md:pb-10">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-6 text-xs font-light text-[#697383] sm:justify-start sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        <span>
          © {CURRENT_YEAR} {footer.name}
        </span>
      </div>
    </footer>
  )
}

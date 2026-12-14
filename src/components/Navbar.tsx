import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { assetUrl, portfolioContent, type Locale } from '../data/content'

interface NavbarProps {
  locale: Locale
  onToggleLocale: (next: Locale) => void
}

export function Navbar({ locale, onToggleLocale }: NavbarProps) {
  const { nav, contact } = portfolioContent
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 42)
  })

  const cvHref = assetUrl(contact.cvFilename)

  const links = [
    { id: 'highlights', label: nav.highlights[locale], href: '#highlights' },
    { id: 'about', label: nav.about[locale], href: '#about' },
    { id: 'contact', label: nav.contact[locale], href: '#contact' },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label={locale === 'no' ? 'Hovednavigasjon' : 'Primary navigation'}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'surface-glass bg-[#071022]/85 shadow-[0_12px_40px_-16px_rgba(2,6,18,0.9)]'
            : 'border border-transparent bg-[#060d1b]/30 backdrop-blur-sm'
        }`}
      >
        {/* Brand monogram / scroll to top */}
        <a
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#f4f7fb] transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/12 bg-[#0c1a34] font-display text-[11px] font-bold tracking-tight text-[#72bef8]"
          >
            AK
          </span>
          <span className="font-mono-label text-[11px] sm:text-xs">{nav.brand}</span>
        </a>

        {/* Desktop center anchors */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-[13px] font-medium text-[#98abc4] transition-colors hover:text-[#f4f7fb]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right controls: NO | EN toggle + CV quick action + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label={locale === 'no' ? 'Velg språk' : 'Select language'}
            className="inline-flex items-center rounded-full border border-white/10 bg-[#0b162b]/90 p-0.5"
          >
            {(['no', 'en'] as const).map((lang) => {
              const active = locale === lang
              return (
                <button
                  key={lang}
                  type="button"
                  id={`lang-toggle-${lang}`}
                  onClick={() => onToggleLocale(lang)}
                  aria-pressed={active}
                  className={`rounded-full px-2.5 py-1 font-mono-label text-[11px] font-medium uppercase tracking-wider transition-all ${
                    active
                      ? 'bg-[#72bef8]/18 text-[#f4f7fb] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                      : 'text-[#8ea3be] hover:text-[#f4f7fb]'
                  }`}
                >
                  {lang}
                </button>
              )
            })}
          </div>

          <a
            id="nav-download-cv"
            href={cvHref}
            download={contact.cvFilename}
            className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f7fb] transition-colors hover:border-[#72bef8]/40 hover:bg-[#72bef8]/10 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#72bef8]" />
            <span>{nav.cvLabel[locale]}</span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label={locale === 'no' ? 'Meny' : 'Menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0b162b]/80 text-[#f4f7fb] transition-colors hover:border-white/20 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile collapsible anchor drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/15 bg-[#071124]/95 p-3 shadow-[0_24px_56px_-12px_rgba(2,6,18,0.96)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#dbe7f6] transition-colors hover:bg-white/[0.05]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={cvHref}
                download={contact.cvFilename}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-between rounded-xl border border-white/10 bg-[#72bef8]/10 px-3.5 py-2.5 text-sm font-medium text-[#f4f7fb]"
              >
                <span>{contact.downloadCv[locale]}</span>
                <Download className="h-4 w-4 text-[#72bef8]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HighlightsSection } from './components/HighlightsSection'
import { MouseBacklight } from './components/MouseBacklight'
import { WheelNav } from './components/WheelNav'
import { portfolioContent, type Locale } from './data/content'

const STORAGE_KEY = 'akirkeng-portfolio-locale'

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'no'
  const params = new URLSearchParams(window.location.search)
  const queryLang = params.get('lang')?.toLowerCase()
  if (queryLang === 'en' || queryLang === 'no') {
    return queryLang
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'no') {
      return saved
    }
  } catch {
    // Ignore storage restriction errors
  }
  return 'no'
}

export function App() {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'no' ? 'nb' : 'en'
    document.title = portfolioContent.meta.title[locale]

    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) {
      descMeta.setAttribute('content', portfolioContent.meta.description[locale])
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage restriction errors
    }
  }, [locale])

  const handleToggleLocale = (next: Locale) => {
    setLocale(next)
    try {
      const url = new URL(window.location.href)
      if (next === 'en') {
        url.searchParams.set('lang', 'en')
      } else {
        url.searchParams.delete('lang')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history API issues
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="canvas-gradient relative min-h-screen text-[#eef1f6]">
        {/* Subtle mouse-following backlight behind main content */}
        <MouseBacklight />

        {/* Ultra-subtle fixed grain texture */}
        <div aria-hidden="true" className="film-grain" />

        {/* Minimal floating language toggle (Poppins Light) */}
        <div
          role="group"
          aria-label={locale === 'no' ? 'Velg språk' : 'Select language'}
          className="fixed right-5 top-5 z-40 flex items-center gap-2 text-xs font-light tracking-[0.04em] sm:right-8 sm:top-7"
        >
          <button
            type="button"
            id="lang-toggle-no"
            onClick={() => handleToggleLocale('no')}
            aria-pressed={locale === 'no'}
            className={`cursor-pointer font-light uppercase transition-colors ${
              locale === 'no'
                ? 'text-[#eef1f6]'
                : 'text-[#657082] hover:text-[#9ca5b3]'
            }`}
          >
            NO
          </button>
          <span aria-hidden="true" className="text-[#454f5f]">
            /
          </span>
          <button
            type="button"
            id="lang-toggle-en"
            onClick={() => handleToggleLocale('en')}
            aria-pressed={locale === 'en'}
            className={`cursor-pointer font-light uppercase transition-colors ${
              locale === 'en'
                ? 'text-[#eef1f6]'
                : 'text-[#657082] hover:text-[#9ca5b3]'
            }`}
          >
            EN
          </button>
        </div>

        {/* Left-side curved wheel navigation */}
        <WheelNav locale={locale} />

        <main className="relative z-10">
          <Hero locale={locale} />
          <HighlightsSection locale={locale} />
          <AboutSection locale={locale} />
          <ContactSection locale={locale} />
        </main>

        <Footer locale={locale} />
      </div>
    </MotionConfig>
  )
}

export default App

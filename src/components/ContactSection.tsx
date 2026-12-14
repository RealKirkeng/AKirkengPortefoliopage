import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
} from 'lucide-react'
import { assetUrl, portfolioContent, type Locale } from '../data/content'
import { TopographicBackdrop } from './TopographicBackdrop'

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

interface ContactSectionProps {
  locale: Locale
}

export function ContactSection({ locale }: ContactSectionProps) {
  const { contact } = portfolioContent
  const prefersReducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)

  const cvHref = assetUrl(contact.cvFilename)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = contact.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }

    window.setTimeout(() => {
      setCopied(false)
    }, 2400)
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="surface-glass relative overflow-hidden rounded-[2rem] p-7 sm:p-11 lg:p-14"
        >
          <TopographicBackdrop variant="section" className="opacity-45" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left column: Headline & copy */}
            <div className="lg:col-span-7">
              <p className="font-mono-label text-xs tracking-[0.2em] text-[#72bef8] uppercase">
                {contact.eyebrow[locale]}
              </p>
              <h2 className="text-display mt-3 text-3xl font-bold text-[#f4f7fb] sm:text-4xl lg:text-[40px] lg:leading-[1.12]">
                {contact.heading[locale]}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#98abc4]">
                {contact.subtitle[locale]}
              </p>

              {/* Email & Primary Actions */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  id="contact-copy-email"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#f4f7fb] px-5 py-3 text-sm font-semibold text-[#060d1b] shadow-[0_12px_30px_-12px_rgba(114,190,248,0.5)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      <span>{contact.copiedEmail[locale]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{contact.copyEmail[locale]}</span>
                    </>
                  )}
                </button>

                <a
                  id="contact-send-email"
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#f4f7fb] transition-colors hover:border-[#72bef8]/45 hover:bg-[#72bef8]/10"
                >
                  <Mail className="h-4 w-4 text-[#72bef8]" />
                  <span>{contact.sendEmail[locale]}</span>
                </a>

                <a
                  id="contact-download-cv"
                  href={cvHref}
                  download={contact.cvFilename}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d2c2aa]/30 bg-[#d2c2aa]/[0.08] px-5 py-3 text-sm font-medium text-[#f2e9dc] transition-colors hover:border-[#d2c2aa]/60 hover:bg-[#d2c2aa]/[0.15]"
                >
                  <Download className="h-4 w-4 text-[#d2c2aa]" />
                  <span>{contact.downloadCv[locale]}</span>
                </a>
              </div>

              <p className="mt-5 font-mono-label text-xs text-[#98abc4]">
                {contact.email}
              </p>
            </div>

            {/* Right column: Direct Profiles */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                id="contact-linkedin"
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#081327]/80 px-5 py-4 transition-colors hover:border-[#72bef8]/40 hover:bg-[#0d1d3a]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#72bef8]">
                    <LinkedinGlyph className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#f4f7fb]">
                      {contact.linkedinLabel}
                    </div>
                    <div className="font-mono-label text-xs text-[#8ba1bd]">
                      linkedin.com/in/akirkeng
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8ba1bd] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#72bef8]" />
              </a>

              {contact.githubUrl && (
                <a
                  id="contact-github"
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#081327]/80 px-5 py-4 transition-colors hover:border-[#72bef8]/40 hover:bg-[#0d1d3a]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#d2c2aa]">
                      <GithubGlyph className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#f4f7fb]">
                        {contact.githubLabel}
                      </div>
                      <div className="font-mono-label text-xs text-[#8ba1bd]">
                        github.com/RealKirkeng · {contact.githubContext[locale]}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8ba1bd] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d2c2aa]" />
                </a>
              )}

              <p className="mt-1 px-1 text-xs leading-relaxed text-[#7c92ae]">
                {contact.availabilityNote[locale]}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

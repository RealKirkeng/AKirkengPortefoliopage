import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { assetUrl, portfolioContent, type Locale } from '../data/content'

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
      className="relative scroll-mt-12 border-t border-white/[0.07] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10 md:pl-28 lg:pl-20 xl:pl-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-display text-3xl font-medium text-[#eef1f6] sm:text-4xl">
            {contact.heading[locale]}
          </h2>
          <p className="mt-3 max-w-lg text-base font-normal text-[#8f98a6]">
            {contact.subtitle[locale]}
          </p>

          {/* Direct email row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              id="contact-send-email"
              href={`mailto:${contact.email}`}
              className="text-display inline-flex items-center gap-2.5 text-xl font-medium text-[#eef1f6] transition-colors hover:text-[#6ca8e6] sm:text-2xl"
            >
              <Mail className="h-5 w-5 text-[#6ca8e6]" />
              <span>{contact.email}</span>
            </a>

            <button
              type="button"
              id="contact-copy-email"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-xs font-light tracking-[0.02em] text-[#cfd6e2] transition-colors hover:border-white/25 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#6ca8e6]" />
                  <span>{contact.copiedEmail[locale]}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8f98a6]" />
                  <span>{contact.copyEmail[locale]}</span>
                </>
              )}
            </button>
          </div>

          {/* Large, welcoming full-width LinkedIn card */}
          <motion.a
            id="contact-linkedin"
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-12 flex flex-col gap-5 rounded-2xl border border-[#6ca8e6]/28 bg-gradient-to-r from-[#0f1b30]/95 via-[#0e1626]/95 to-[#0c121e]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6ca8e6]/60 hover:shadow-[0_22px_50px_-22px_rgba(108,168,230,0.34)] sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6ca8e6]/25 bg-[#6ca8e6]/12 text-[#6ca8e6] transition-transform duration-300 group-hover:scale-105">
                <LinkedinGlyph className="h-5 w-5" />
              </span>
              <div>
                <div className="text-lg font-medium text-[#eef1f6] sm:text-xl">
                  {contact.linkedinLabel}
                </div>
                <div className="mt-0.5 text-sm font-normal text-[#9aa4b3]">
                  {contact.linkedinInvite[locale]} · linkedin.com/in/akirkeng
                </div>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#6ca8e6]/30 bg-[#6ca8e6]/10 px-4 py-2 text-xs font-light tracking-[0.02em] text-[#eef1f6] transition-colors duration-300 group-hover:border-[#6ca8e6]/60 group-hover:bg-[#6ca8e6]/20">
              <span>{contact.linkedinAction[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#6ca8e6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </motion.a>

          {/* Rounded pill bubbles underneath for CV download & GitHub */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              id="contact-download-cv"
              href={cvHref}
              download={contact.cvFilename}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#eef1f6] px-5 py-2.5 text-xs font-light tracking-[0.02em] text-[#090d14] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{contact.downloadCv[locale]}</span>
            </a>

            {contact.githubUrl && (
              <a
                id="contact-github"
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-2.5 text-xs font-light tracking-[0.02em] text-[#eef1f6] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/28 hover:bg-white/[0.08]"
              >
                <GithubGlyph className="h-3.5 w-3.5 text-[#cfd6e2]" />
                <span>{contact.githubLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6ca8e6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

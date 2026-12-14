import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { assetUrl, portfolioContent, type Locale } from '../data/content'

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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-display text-3xl font-semibold text-[#eef1f6] sm:text-4xl">
            {contact.heading[locale]}
          </h2>
          <p className="mt-3 max-w-lg text-base text-[#8f98a6]">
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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#cfd6e2] transition-colors hover:border-white/25 hover:text-white"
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

          {/* Minimal action & profile row */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-8">
            <a
              id="contact-download-cv"
              href={cvHref}
              download={contact.cvFilename}
              className="inline-flex items-center gap-2 rounded-md bg-[#eef1f6] px-4 py-2.5 text-sm font-medium text-[#090d14] transition-colors hover:bg-white"
            >
              <Download className="h-4 w-4" />
              <span>{contact.downloadCv[locale]}</span>
            </a>

            <a
              id="contact-linkedin"
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#cfd6e2] transition-colors hover:text-[#eef1f6]"
            >
              <span>{contact.linkedinLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#6ca8e6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {contact.githubUrl && (
              <a
                id="contact-github"
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#8f98a6] transition-colors hover:text-[#eef1f6]"
              >
                <span>{contact.githubLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-[#6ca8e6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

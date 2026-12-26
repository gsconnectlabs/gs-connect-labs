import { useState } from 'react'
import { ArrowRight, Mail, Copy, Check, X } from 'lucide-react'
import { COMPANY } from '../../data/homepageContent'
import Reveal from './ui/Reveal'

export default function FinalCta({ selectedService, onClearService }) {
  const [copied, setCopied] = useState(false)

  const mailSubject = selectedService
    ? `Project Inquiry: ${selectedService} - ${COMPANY.shortName}`
    : `Project Inquiry - ${COMPANY.shortName}`

  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(mailSubject)}`

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API may be unavailable in restricted contexts; mailto link remains functional.
    }
  }

  return (
    <section
      id="contact"
      className="relative bg-corp-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-corp-teal-soft">
              <span aria-hidden="true" className="h-px w-6 bg-corp-teal-soft" />
              Start a Conversation
            </p>

            <h2 className="mt-4 max-w-2xl font-display text-[2rem] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
              Have an Idea? Let&apos;s Build Something Meaningful.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-300">
              Whether you&apos;re planning a new application, modernising business
              operations or exploring intelligent automation, let&apos;s discuss how we
              can help.
            </p>

            {selectedService && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-corp-teal-soft/40 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-corp-teal-soft">
                <span>Selected topic: {selectedService}</span>
                <button
                  type="button"
                  onClick={onClearService}
                  className="focus-on-dark rounded-sm p-0.5 text-corp-teal-soft hover:text-white"
                  aria-label="Clear selected service topic"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.08} className="w-full sm:w-auto lg:justify-self-end">
            <div className="flex w-full flex-col gap-3 sm:w-[310px]">
              <a
                href={mailtoHref}
                className="btn-corp-primary focus-on-dark w-full"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex w-full items-center gap-2">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="btn-corp-outline-dark focus-on-dark flex-1 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0 text-corp-teal-soft" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="focus-on-dark inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-md border border-white/25 text-slate-200 transition-colors hover:border-white/55 hover:bg-white/[0.06] hover:text-white"
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  title={copied ? 'Copied' : 'Copy email'}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-corp-teal-soft" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {copied && (
                <p role="status" className="text-center text-xs font-medium text-corp-teal-soft sm:text-left">
                  Copied {COMPANY.email} to clipboard.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

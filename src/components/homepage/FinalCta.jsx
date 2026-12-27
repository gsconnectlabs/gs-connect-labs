import { ArrowRight, Mail, X } from 'lucide-react'
import {
  COMPANY,
  EMAILS,
  CONTACT_CHANNELS,
  buildMailto,
} from '../../data/homepageContent'
import ContactForm from './ContactForm'
import Reveal from './ui/Reveal'

export default function FinalCta({ selectedService, onClearService }) {
  const projectSubject = selectedService
    ? `New Project Enquiry: ${selectedService} - ${COMPANY.shortName}`
    : `New Project Enquiry - ${COMPANY.shortName}`

  const projectMailto = buildMailto(EMAILS.projects, projectSubject)
  const generalMailto = buildMailto(EMAILS.contact, `General Enquiry - ${COMPANY.shortName}`)

  return (
    <section
      id="contact"
      className="relative bg-corp-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-16">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-corp-cyan">
              <span aria-hidden="true" className="h-px w-6 bg-corp-cyan" />
              Let&apos;s Build Something Together
            </p>

            <h2 className="mt-4 max-w-2xl font-display text-[2rem] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
              Have an Idea? Let&apos;s Build Something Meaningful.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.7] text-slate-300">
              Whether you&apos;re planning a new application, modernising business
              operations or exploring intelligent automation, reach the right team
              directly below or submit an enquiry.
            </p>

            {selectedService && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-corp-cyan/40 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-corp-cyan">
                <span>Selected topic: {selectedService}</span>
                <button
                  type="button"
                  onClick={onClearService}
                  className="focus-on-dark rounded-full p-0.5 text-corp-cyan hover:text-white"
                  aria-label="Clear selected service topic"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={projectMailto}
                className="btn-corp-orange focus-on-dark w-full px-6 py-3.5 sm:w-auto"
                aria-label={`Discuss your project via email at ${EMAILS.projects}`}
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={generalMailto}
                className="btn-corp-outline-dark focus-on-dark w-full px-6 py-3.5 sm:w-auto"
                aria-label={`Send a general enquiry via email at ${EMAILS.contact}`}
              >
                <Mail className="h-4 w-4 shrink-0 text-corp-cyan" aria-hidden="true" />
                <span>General Enquiry</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm selectedService={selectedService} />
          </Reveal>
        </div>

        {/* Clean 3-channel corporate email directory (no heavy boxed cards) */}
        <Reveal delay={0.12}>
          <div
            className="mt-14 grid gap-x-10 gap-y-7 border-t border-white/15 pt-10 lg:grid-cols-3"
            aria-label="Official contact email directory"
          >
            {CONTACT_CHANNELS.map((channel) => (
              <div key={channel.id} className="flex flex-col">
                <div className="flex items-center gap-2 text-corp-cyan">
                  <channel.icon className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                    {channel.label}
                  </p>
                </div>
                <a
                  href={buildMailto(channel.email, channel.subject)}
                  className="focus-on-dark mt-2.5 inline-block w-fit rounded-sm font-display text-[0.95rem] font-semibold text-white underline-offset-4 transition-colors hover:text-corp-cyan hover:underline break-all"
                  aria-label={`${channel.label}: email ${channel.email}`}
                >
                  {channel.email}
                </a>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {channel.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

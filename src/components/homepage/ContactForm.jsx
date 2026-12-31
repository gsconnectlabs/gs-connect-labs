import { useEffect, useState } from 'react'
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { EMAILS, SERVICES, buildMailto } from '../../data/homepageContent'

const TOPIC_OPTIONS = [
  'General Enquiry',
  ...SERVICES.map((s) => s.title),
  'Other',
]

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  topic: 'General Enquiry',
  message: '',
}

// Public Web3Forms access key — MUST be generated for projects@gsconnectlabs.com
// at https://web3forms.com and set via VITE_WEB3FORMS_ACCESS_KEY (local .env / Vercel env vars).
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

export default function ContactForm({ selectedService }) {
  const [form, setForm] = useState({
    ...EMPTY_FORM,
    topic: selectedService || EMPTY_FORM.topic,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState('idle') // 'idle' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, topic: selectedService }))
    }
  }, [selectedService])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status !== 'idle') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const botcheckChecked = Boolean(e.currentTarget.elements?.botcheck?.checked)
    if (botcheckChecked) {
      setStatus('error')
      setStatusMessage(
        `Submission could not be processed. Please email us directly at ${EMAILS.projects}.`
      )
      return
    }

    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedCompany = form.company.trim()
    const trimmedMessage = form.message.trim()
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error')
      setStatusMessage(
        'Please enter your name, a valid work email address, and project details.'
      )
      return
    }

    // Honest guard: never report success when no Web3Forms access key is configured.
    if (!ACCESS_KEY) {
      setStatus('error')
      setStatusMessage(
        `Online form delivery is not configured yet. Please email us directly at ${EMAILS.projects}.`
      )
      return
    }

    setIsSubmitting(true)
    setStatus('idle')
    setStatusMessage('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New Website Enquiry: ${form.topic} - GS Connect Labs`,
          from_name: 'GS Connect Labs Website',
          name: trimmedName,
          email: trimmedEmail,
          company: trimmedCompany,
          topic: form.topic,
          message: trimmedMessage,
          botcheck: botcheckChecked,
        }),
      })

      const data = await res.json()
      if (res.ok && data?.success) {
        setStatus('success')
        setStatusMessage(
          'Thank you — your enquiry has been submitted. Our team will respond via email.'
        )
        setForm({ ...EMPTY_FORM, topic: selectedService || EMPTY_FORM.topic })
      } else {
        setStatus('error')
        setStatusMessage(
          data?.message ||
            `We could not submit your enquiry right now. Please email ${EMAILS.projects}.`
        )
      }
    } catch {
      setStatus('error')
      setStatusMessage(
        `Unable to reach the submission service. Please check your connection or email ${EMAILS.projects}.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClasses =
    'focus-on-dark w-full rounded-md border border-white/15 bg-[#0D1930]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-corp-cyan focus:bg-[#0D1930]'

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-white/12 bg-white/[0.04] p-6 sm:p-7"
      aria-label="Project enquiry form"
    >
      {/* Hidden honeypot field for basic spam prevention */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mb-5">
        <h3 className="font-display text-lg font-bold text-white">
          Send a Project Enquiry
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          {ACCESS_KEY ? (
            <>
              Enquiries are routed to{' '}
              <a
                href={buildMailto(EMAILS.projects, `New Project Enquiry: ${form.topic} - GS Connect Labs`)}
                className="focus-on-dark rounded-sm font-medium text-corp-cyan hover:underline"
              >
                {EMAILS.projects}
              </a>
              .
            </>
          ) : (
            <>
              Preview mode: online submission awaits Web3Forms configuration. You can
              always reach us directly at{' '}
              <a
                href={buildMailto(EMAILS.projects, `New Project Enquiry: ${form.topic} - GS Connect Labs`)}
                className="focus-on-dark rounded-sm font-medium text-corp-cyan hover:underline"
              >
                {EMAILS.projects}
              </a>
              .
            </>
          )}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="mb-1.5 block text-xs font-medium text-slate-200">
            Name <span className="text-corp-orange" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="mb-1.5 block text-xs font-medium text-slate-200">
            Work Email <span className="text-corp-orange" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-company" className="mb-1.5 block text-xs font-medium text-slate-200">
            Company <span className="text-slate-400">(optional)</span>
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange}
            placeholder="Organisation name"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="enquiry-topic" className="mb-1.5 block text-xs font-medium text-slate-200">
            Topic
          </label>
          <select
            id="enquiry-topic"
            name="topic"
            value={form.topic}
            onChange={handleChange}
            className={inputClasses}
          >
            {TOPIC_OPTIONS.map((topic) => (
              <option key={topic} value={topic} className="bg-[#0D1930] text-white">
                {topic}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="enquiry-message" className="mb-1.5 block text-xs font-medium text-slate-200">
          Project Details <span className="text-corp-orange" aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your goals, timeline, and requirements..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-corp-orange focus-on-dark mt-5 w-full py-3 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            Sending Enquiry...
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Send Enquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <div aria-live="polite" className="mt-3 min-h-[1.25rem]">
        {status === 'success' && (
          <p className="flex items-start gap-2 text-xs text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 text-xs text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-corp-orange" aria-hidden="true" />
            <span>{statusMessage}</span>
          </p>
        )}
      </div>
    </form>
  )
}

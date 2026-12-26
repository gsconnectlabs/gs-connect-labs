import { Mail } from 'lucide-react'
import { COMPANY, NAV_LINKS, FOOTER_SERVICES } from '../../data/homepageContent'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-corp-navy-deep text-slate-300">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="focus-on-dark inline-block rounded-sm py-1"
              aria-label={`${COMPANY.shortName} — Back to top`}
            >
              <BrandLogo tone="dark" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
              {COMPANY.tagline}
            </p>
            <p className="mt-2 text-xs text-slate-400">{COMPANY.positioning}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-on-dark rounded-sm text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="focus-on-dark rounded-sm text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
              Contact
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Reach out directly to discuss software engineering, enterprise technology,
              or product enquiries.
            </p>
            <a
              href={`mailto:${COMPANY.email}`}
              className="focus-on-dark mt-3 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-corp-teal-soft transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{COMPANY.email}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">{COMPANY.copyright}</p>
          <p className="text-xs text-slate-500">Homepage Prototype V1</p>
        </div>
      </div>
    </footer>
  )
}

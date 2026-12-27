import {
  COMPANY,
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICES,
  FOOTER_CONTACT_LINKS,
} from '../../data/homepageContent'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-corp-navy-deep text-slate-300">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.85fr_1.2fr]">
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

          {/* Company */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  {item.type === 'mailto' ? (
                    <a
                      href={item.href}
                      className="focus-on-dark group inline-flex flex-col rounded-sm text-sm transition-colors"
                      aria-label={`${item.label}: email ${item.email}`}
                    >
                      <span className="text-slate-400 group-hover:text-white">
                        {item.label}
                      </span>
                      <span className="text-xs text-corp-cyan/90 group-hover:text-white break-all">
                        {item.email}
                      </span>
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      className="focus-on-dark rounded-sm text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  )}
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
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CONTACT_LINKS.map((item) => (
                <li key={item.label} className="text-sm">
                  <span className="text-slate-400">{item.label}: </span>
                  <a
                    href={item.href}
                    className="focus-on-dark rounded-sm font-medium text-corp-cyan transition-colors hover:text-white break-all"
                    aria-label={`${item.label} email: ${item.email}`}
                  >
                    {item.email}
                  </a>
                </li>
              ))}
            </ul>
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

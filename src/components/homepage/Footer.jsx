import {
  COMPANY,
  FOOTER_COMPANY_LINKS,
  FOOTER_CONTACT_LINKS,
} from '../../data/homepageContent'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-corp-navy-deep text-slate-300">
      <div className="container-shell py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_1.1fr] md:gap-12 lg:grid-cols-[1.4fr_0.75fr_1.15fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="focus-on-dark inline-block rounded-sm py-1"
              aria-label={`${COMPANY.shortName} — Back to top`}
            >
              <BrandLogo tone="dark" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
              {COMPANY.tagline}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">{COMPANY.positioning}.</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY_LINKS.map((item) => (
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
            <ul className="mt-4 space-y-3">
              {FOOTER_CONTACT_LINKS.map((item) => (
                <li key={item.label} className="flex flex-col gap-0.5 text-sm lg:flex-row lg:items-baseline lg:gap-2">
                  <span className="shrink-0 text-slate-400">{item.label}</span>
                  <span aria-hidden="true" className="hidden text-slate-600 lg:inline">
                    &ndash;
                  </span>
                  <a
                    href={item.href}
                    className="focus-on-dark w-fit rounded-sm font-medium text-corp-cyan transition-colors hover:text-white break-all"
                    aria-label={`${item.label}: email ${item.email}`}
                  >
                    {item.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">{COMPANY.copyright}</p>
          <p className="text-xs text-slate-500">Homepage Prototype V1</p>
        </div>
      </div>
    </footer>
  )
}

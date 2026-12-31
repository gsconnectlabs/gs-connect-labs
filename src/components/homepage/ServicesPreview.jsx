import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/homepageContent'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function ServicesPreview({ onSelectService }) {
  const handleExplore = (e, serviceTitle) => {
    e.preventDefault()
    if (onSelectService) {
      onSelectService(serviceTitle)
    }
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="services"
      className="section-spacing border-y border-corp-line bg-corp-canvas"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          {/* Left editorial rail (sticky on desktop) */}
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our Expertise"
              title="Engineering Solutions Across the Digital Landscape."
              description="Structured engineering capabilities across mobile, web, cloud contact centers, micro-SaaS, AI agents, and conversational automation."
            />

            <Reveal delay={0.1} className="mt-8">
              <a
                href="#contact"
                className="btn-corp-outline-light w-full sm:w-auto"
              >
                Discuss a Requirement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-8 hidden border-t border-corp-line pt-6 text-xs leading-relaxed text-corp-muted lg:block">
                Select any capability on the right to jump to our contact section with
                that topic pre-filled for{' '}
                <span className="font-medium text-corp-navy">projects@gsconnectlabs.com</span>.
              </p>
            </Reveal>
          </div>

          {/* Right editorial numbered list */}
          <div className="border-t border-corp-line-strong">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <article className="group border-b border-corp-line transition-colors duration-200 hover:bg-white">
                  <div className="grid gap-5 py-7 sm:grid-cols-[72px_1fr] sm:gap-6 sm:px-5 sm:py-8">
                    {/* Number & quiet icon */}
                    <div className="flex items-center justify-between sm:flex-col sm:items-start sm:justify-start sm:gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-corp-blue">
                        {service.num}
                      </span>
                      <service.icon
                        className="h-5 w-5 text-corp-slate transition-colors group-hover:text-corp-blue"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-corp-navy">
                          {service.title}
                        </h3>
                        <a
                          href="#contact"
                          onClick={(e) => handleExplore(e, service.title)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm text-[13.5px] font-semibold text-corp-blue transition-colors hover:text-corp-navy"
                          aria-label={`Explore ${service.title} — jump to contact section`}
                        >
                          Explore Service
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <p className="mt-2.5 max-w-[60ch] text-[0.95rem] leading-[1.65] text-corp-muted">
                        {service.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-[13.5px] text-corp-ink"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-corp-cyan"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

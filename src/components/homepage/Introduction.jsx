import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BUSINESS_PILLARS } from '../../data/homepageContent'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Introduction() {
  return (
    <section id="what-we-do" className="section-spacing bg-white">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          {/* Left editorial lead */}
          <div>
            <SectionHeading
              eyebrow="What We Do"
              title="Technology That Works for Your Business."
              description="GS Connect Labs brings together software engineering, enterprise technology expertise and digital product innovation to help businesses solve real-world challenges."
            />

            <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#services" className="btn-corp-orange">
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#products" className="btn-corp-outline-light">
                View Products
              </a>
            </Reveal>
          </div>

          {/* Right structured corporate pillar tiles */}
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {BUSINESS_PILLARS.map((pillar, index) => {
              const isWide = index === 2
              return (
                <Reveal
                  key={pillar.id}
                  delay={index * 0.06}
                  className={isWide ? 'sm:col-span-2' : ''}
                >
                  <a
                    href={index === 2 ? '#products' : '#services'}
                    className="group flex h-full flex-col justify-between rounded-lg border border-corp-line bg-corp-canvas p-6 transition-all duration-200 hover:border-corp-blue/50 hover:bg-white hover:shadow-corp-md sm:p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-corp-navy ring-1 ring-corp-line transition-colors group-hover:bg-corp-navy group-hover:text-white group-hover:ring-corp-navy">
                          <pillar.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-corp-blue transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-corp-navy">
                        {pillar.title}
                      </h3>

                      <p className="mt-2.5 text-[0.93rem] leading-[1.65] text-corp-muted">
                        {pillar.description}
                      </p>
                    </div>

                    <p className="mt-5 border-t border-corp-line pt-3.5 font-mono text-[11px] font-medium tracking-[0.04em] text-corp-slate">
                      {pillar.scope}
                    </p>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

import { BUSINESS_PILLARS } from '../../data/homepageContent'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Introduction() {
  return (
    <section id="what-we-do" className="section-spacing bg-white">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow="What We Do"
            title="Technology That Works for Your Business."
          />
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-[1.7] text-corp-muted lg:ml-auto lg:pb-1">
              GS Connect Labs brings together software engineering, enterprise
              technology expertise and digital product innovation to help businesses
              solve real-world challenges.
            </p>
          </Reveal>
        </div>

        {/* Hairline-divided horizontal pillar layout */}
        <div className="mt-14 border-t border-corp-line pt-2 md:grid md:grid-cols-3 md:divide-x md:divide-corp-line md:pt-0">
          {BUSINESS_PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar.id}
              delay={index * 0.06}
              className="border-b border-corp-line py-8 last:border-b-0 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-corp-teal">
                  {pillar.id}
                </span>
                <pillar.icon
                  className="h-5 w-5 text-corp-slate"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-6 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-corp-navy">
                {pillar.title}
              </h3>

              <p className="mt-3 text-[0.95rem] leading-[1.68] text-corp-muted">
                {pillar.description}
              </p>

              <p className="mt-6 border-t border-corp-line/70 pt-4 font-mono text-[11px] font-medium tracking-[0.04em] text-corp-slate">
                {pillar.scope}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { VALUE_PROPOSITIONS } from '../../data/homepageContent'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function WhyUs() {
  return (
    <section id="why-us" className="section-spacing bg-white">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow="Why GS Connect Labs"
            title="Engineering with Purpose. Innovation with Impact."
          />
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-[1.7] text-corp-muted lg:ml-auto lg:pb-1">
              We focus on clear engineering judgment, practical outcomes, and
              software that stays maintainable as your business evolves.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 border-t border-corp-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPOSITIONS.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 0.05}
              className="border-b border-corp-line py-8 lg:border-b-0 lg:py-9"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-corp-canvas text-corp-blue ring-1 ring-corp-line">
                <item.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-corp-navy">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.93rem] leading-[1.66] text-corp-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

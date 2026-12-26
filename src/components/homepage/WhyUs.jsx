import { COMPANY, VALUE_PROPOSITIONS } from '../../data/homepageContent'
import { GSMark } from './ui/BrandLogo'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function WhyUs() {
  return (
    <section
      id="about"
      className="section-spacing border-t border-corp-line bg-corp-canvas"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why GS Connect Labs"
              title="Engineering with Purpose. Innovation with Impact."
              description="We combine disciplined software engineering with practical product thinking — helping startups, SMEs, and enterprise technology teams deliver reliable solutions."
            />

            <Reveal delay={0.1} className="mt-8">
              <div className="relative overflow-hidden bg-corp-navy p-7 text-white sm:p-8">
                <GSMark
                  tone="dark"
                  className="pointer-events-none absolute -bottom-5 -right-4 h-28 w-auto opacity-[0.07]"
                />
                <p className="relative font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-corp-teal-soft">
                  Guiding Principle
                </p>
                <p className="relative mt-3 font-display text-lg font-semibold leading-snug text-white sm:text-[1.2rem]">
                  &ldquo;{COMPANY.tagline}&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          {/* Open hairline-divided 2x2 value grid */}
          <div className="grid border-t border-corp-line-strong sm:grid-cols-2">
            {VALUE_PROPOSITIONS.map((item, index) => (
              <Reveal
                key={item.id}
                delay={index * 0.05}
                className={`border-b border-corp-line py-8 sm:px-7 sm:py-9 ${
                  index % 2 === 0 ? 'sm:pl-0 sm:border-r sm:border-r-corp-line' : 'sm:pr-0'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-corp-blue">
                    {item.id}
                  </span>
                  <item.icon
                    className="h-5 w-5 text-corp-slate"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-corp-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.68] text-corp-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

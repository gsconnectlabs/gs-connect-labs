import { INDUSTRIES_AUDIENCE } from '../../data/homepageContent'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Industries() {
  return (
    <section
      id="industries"
      className="section-spacing border-y border-corp-line bg-corp-canvas"
    >
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow="Industries & Teams"
            title="Built for Teams Across Every Stage of Growth."
          />
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-[1.7] text-corp-muted lg:ml-auto lg:pb-1">
              From early-stage product founders to established enterprise technology
              teams, we adapt our engineering approach to fit your operational goals.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid border-t border-corp-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_AUDIENCE.map((item, index) => {
            const borderClasses = [
              'border-b border-corp-line py-8',
              index % 2 === 0 ? 'sm:pr-7 sm:border-r sm:border-r-corp-line' : 'sm:pl-7',
              'lg:border-b-0 lg:px-7 lg:py-9',
              index === 0 ? 'lg:pl-0' : '',
              index === INDUSTRIES_AUDIENCE.length - 1 ? 'lg:pr-0' : 'lg:border-r lg:border-r-corp-line',
            ].join(' ')

            return (
              <Reveal key={item.code} delay={index * 0.05} className={borderClasses}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-corp-blue">
                    {item.code}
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
                <p className="mt-2.5 text-[0.93rem] leading-[1.65] text-corp-muted">
                  {item.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

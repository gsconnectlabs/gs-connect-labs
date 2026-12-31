import { ArrowRight } from 'lucide-react'
import { COMPANY } from '../../data/homepageContent'
import { GSMark } from './ui/BrandLogo'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function AboutUs() {
  return (
    <section
      id="about"
      className="section-spacing border-t border-corp-line bg-corp-canvas"
    >
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About Us"
              title="A Focused Software Engineering & Digital Product Studio."
              description="GS Connect Labs unites custom software development, enterprise contact center engineering, and hands-on product building under one disciplined team."
            />

            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[60ch] text-[0.95rem] leading-[1.7] text-corp-muted">
                Whether partnering with founders to shape a new application, modernising
                customer-engagement workflows with cloud technologies, or releasing
                practical utilities of our own, we favour clarity, reliability, and
                thoughtful execution at every step.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-8">
              <a href="#contact" className="btn-corp-navy">
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-xl bg-corp-navy p-8 text-white shadow-corp-md sm:p-10">
              <GSMark
                tone="dark"
                className="pointer-events-none absolute -bottom-6 -right-4 h-36 w-auto opacity-[0.08]"
              />

              <p className="relative inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-corp-cyan">
                <span aria-hidden="true" className="h-px w-5 bg-corp-cyan" />
                Our Guiding Principle
              </p>

              <p className="relative mt-4 font-display text-2xl font-bold leading-[1.28] tracking-[-0.02em] text-white sm:text-[1.65rem]">
                &ldquo;{COMPANY.tagline}&rdquo;
              </p>

              <div className="relative mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                <div>
                  <p className="font-mono text-[11px] font-medium text-corp-cyan">01</p>
                  <p className="mt-1 text-xs font-medium text-slate-200">Software Engineering</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-medium text-corp-cyan">02</p>
                  <p className="mt-1 text-xs font-medium text-slate-200">Enterprise Tech</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-medium text-corp-cyan">03</p>
                  <p className="mt-1 text-xs font-medium text-slate-200">Digital Products</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

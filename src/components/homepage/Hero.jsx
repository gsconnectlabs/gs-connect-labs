import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { COMPANY, HERO_CAPABILITIES } from '../../data/homepageContent'
import HeroVisual from './HeroVisual'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-corp-navy pt-[76px]"
    >
      {/* Subtle architectural tonal plane on the right (no neon blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-[#13233C] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[38%] hidden w-px bg-white/[0.08] lg:block"
      />

      <div className="container-shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left column: editorial corporate statement */}
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-corp-teal-soft"
            >
              <span aria-hidden="true" className="h-px w-7 bg-corp-teal-soft" />
              {COMPANY.positioning}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[2.15rem] font-bold leading-[1.13] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.35rem]"
            >
              Engineering Digital Experiences That Move Businesses Forward.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-[1.7] text-slate-300 sm:text-[1.0625rem]"
            >
              From custom software and intelligent automation to enterprise contact
              center solutions, we transform ambitious ideas into practical digital
              products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#contact" className="btn-corp-primary focus-on-dark w-full sm:w-auto">
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="btn-corp-outline-dark focus-on-dark w-full sm:w-auto"
              >
                Explore Our Services
              </a>
            </motion.div>

            {/* Clean capability ledger */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-12 grid gap-4 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-6"
              aria-label="Core business pillars"
            >
              {HERO_CAPABILITIES.map((item) => (
                <li key={item.code} className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-corp-teal-soft">
                    {item.code}
                  </span>
                  <span className="text-[13.5px] font-medium leading-snug text-slate-100">
                    {item.label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right column: brand-led architectural composition */}
          <div className="w-full">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Crisp bottom hairline transition */}
      <div aria-hidden="true" className="h-px w-full bg-white/10" />
    </section>
  )
}

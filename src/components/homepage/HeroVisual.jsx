import { motion } from 'framer-motion'
import { GSMark } from './ui/BrandLogo'
import { COMPANY } from '../../data/homepageContent'

export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[440px]"
    >
      {/* Clean brand-led architectural emblem plate */}
      <div className="relative overflow-hidden border border-white/15 bg-[#15253E]">
        {/* Architectural registration header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300/80">
            GS Connect Labs
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-corp-teal-soft">
            Est. Engineering Identity
          </span>
        </div>

        {/* Center geometric emblem composition */}
        <div className="relative flex aspect-[4/3.4] items-center justify-center px-8 py-10">
          {/* Subtle architectural drafting hairlines (SVG, static & crisp) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 300"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Crosshair axes */}
            <line x1="180" y1="0" x2="180" y2="300" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
            <line x1="0" y1="150" x2="360" y2="150" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

            {/* Concentric precision guide circles */}
            <circle cx="180" cy="150" r="88" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />
            <circle cx="180" cy="150" r="126" stroke="#5A96E8" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />

            {/* Subtle teal quadrant arc */}
            <path d="M 180 24 A 126 126 0 0 1 306 150" stroke="#48B2B8" strokeOpacity="0.38" strokeWidth="1.5" />

            {/* Architectural corner brackets */}
            <path d="M 28 42 V 28 H 42" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.25" />
            <path d="M 332 42 V 28 H 318" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.25" />
            <path d="M 28 258 V 272 H 42" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.25" />
            <path d="M 332 258 V 272 H 318" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.25" />

            {/* Axis coordinate nodes */}
            <circle cx="180" cy="24" r="2.5" fill="#48B2B8" />
            <circle cx="306" cy="150" r="2.5" fill="#5A96E8" />
          </svg>

          {/* Primary original GS symbol */}
          <div className="relative z-10 flex flex-col items-center">
            <GSMark tone="dark" className="h-[88px] w-auto sm:h-[104px]" />
            <span className="mt-5 font-display text-xs font-bold tracking-[0.26em] text-slate-200">
              GS CONNECT LABS
            </span>
          </div>
        </div>

        {/* Bottom brand principle bar */}
        <div className="border-t border-white/10 bg-[#101D32]/70 px-6 py-5">
          <p className="font-display text-sm font-medium leading-snug text-slate-100">
            {COMPANY.tagline}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
            <span>Software</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-corp-teal-soft" />
            <span>Enterprise</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-corp-blue-soft" />
            <span>Products</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

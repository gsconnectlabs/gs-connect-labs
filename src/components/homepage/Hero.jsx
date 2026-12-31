import { ArrowRight } from 'lucide-react'
import { HERO_COPY } from '../../data/homepageContent'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-corp-navy pt-[76px]"
    >
      {/* Full-bleed desktop artwork seamlessly blended into deep navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <picture>
          <source
            type="image/webp"
            srcSet="/brand/hero-engineering-bg-768.webp 768w, /brand/hero-engineering-bg-1280.webp 1280w, /brand/hero-engineering-bg-1344.webp 1344w"
            sizes="100vw"
          />
          <img
            src="/brand/hero-engineering-bg.jpg"
            alt=""
            width={1344}
            height={756}
            fetchpriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[72%_50%]"
          />
        </picture>
        {/* Smooth directional royal-navy scrim protecting headline legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1930]/95 via-[#111B45]/82 via-[44%] to-transparent" />
        {/* Gentle top/bottom vignette blending into header and white next section */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D1930]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1930]/65 to-transparent" />
      </div>

      <div className="container-shell relative py-14 sm:py-20 lg:flex lg:min-h-[640px] lg:items-center lg:py-24 xl:min-h-[680px]">
        <div className="max-w-[610px]">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-corp-cyan">
            <span aria-hidden="true" className="h-px w-7 bg-corp-cyan" />
            {HERO_COPY.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[2.75rem] lg:text-[3.25rem]">
            {HERO_COPY.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-[1rem] leading-[1.68] text-slate-200 sm:text-[1.05rem]">
            {HERO_COPY.supporting}
          </p>

          {/* Highlighted corporate capability bar */}
          <div className="mt-5 border-l-2 border-corp-orange pl-3.5">
            <p className="text-[13px] font-semibold tracking-[0.02em] text-corp-orange sm:text-sm">
              {HERO_COPY.highlight}
            </p>
          </div>

          <p className="mt-4 max-w-[54ch] text-[0.94rem] leading-[1.68] text-slate-300">
            {HERO_COPY.additional}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="btn-corp-orange focus-on-dark w-full px-7 py-3.5 sm:w-auto"
            >
              {HERO_COPY.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="btn-corp-outline-dark focus-on-dark w-full px-6 py-3.5 sm:w-auto"
            >
              {HERO_COPY.secondaryCta}
            </a>
          </div>
        </div>

        {/* Mobile/Tablet artwork stacked cleanly below copy */}
        <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-[#0D1930] lg:hidden">
          <picture>
            <source
              type="image/webp"
              srcSet="/brand/hero-engineering-bg-768.webp 768w, /brand/hero-engineering-bg-1280.webp 1280w"
              sizes="(max-width: 640px) 100vw, 768px"
            />
            <img
              src="/brand/hero-engineering-bg.jpg"
              alt="Abstract translucent blue glass engineering rings and interconnected circuit pathways representing software, cloud, and automation"
              width={1344}
              height={756}
              decoding="async"
              className="aspect-square w-full object-cover object-[100%_50%] sm:aspect-[4/3] sm:object-[92%_50%]"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}

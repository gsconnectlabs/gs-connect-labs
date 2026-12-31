import { useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import { FEATURED_PRODUCTS } from '../../data/homepageContent'
import ProductMockup from './ProductMockup'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const statusStyles = {
  released: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  mvp: 'border-blue-200 bg-blue-50 text-corp-blue',
  testing: 'border-teal-200 bg-teal-50 text-teal-800',
  development: 'border-corp-line-strong bg-corp-canvas text-corp-slate',
}

export default function FeaturedProducts() {
  const [showNote, setShowNote] = useState(false)

  return (
    <section id="products" className="section-spacing bg-white">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow="Built by GS Connect Labs"
            title="Digital Products Designed to Make Life Simpler."
          />
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-[1.7] text-corp-muted lg:ml-auto lg:pb-1">
              We don&apos;t just build solutions for businesses. We also create our
              own digital products to solve everyday challenges.
            </p>
          </Reveal>
        </div>

        {/* Clean 2-column editorial product showcase */}
        <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
          {FEATURED_PRODUCTS.map((product, index) => (
            <Reveal key={product.id} delay={(index % 2) * 0.06} className="flex flex-col">
              <article className="flex h-full flex-col">
                <div
                  className={`h-[268px] w-full overflow-hidden border border-corp-line sm:h-[288px] ${product.plateClass}`}
                >
                  <ProductMockup type={product.mockupType} />
                </div>

                <div className="flex flex-1 flex-col border-b border-corp-line pt-6 pb-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-corp-muted">
                      {product.category}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[product.statusTone]}`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[1.4rem] font-bold tracking-[-0.015em] text-corp-navy">
                    {product.name}
                  </h3>

                  <p className="mt-2.5 max-w-[56ch] text-[0.95rem] leading-[1.68] text-corp-muted">
                    {product.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-corp-muted">
            Product stages reflect current internal status. No external download links
            are published in this homepage prototype.
          </p>
          <button
            type="button"
            onClick={() => setShowNote((prev) => !prev)}
            className="btn-corp-outline-light shrink-0"
            aria-expanded={showNote}
            aria-controls="products-prototype-note"
          >
            Explore Our Products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Reveal>

        {showNote && (
          <div
            id="products-prototype-note"
            role="status"
            className="mt-5 flex items-start gap-3 border-l-2 border-corp-blue bg-corp-canvas px-5 py-4 text-sm text-corp-ink"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-corp-blue"
              aria-hidden="true"
            />
            <p>
              Dedicated product pages and verified screenshots are planned for the full
              website launch. For general enquiries,{' '}
              <a
                href="#contact"
                className="font-semibold text-corp-blue underline decoration-corp-blue/40 underline-offset-2 hover:text-corp-navy"
              >
                contact our team
              </a>
              . For technical support on existing products, email{' '}
              <a
                href="mailto:support@gsconnectlabs.com?subject=Technical%20Support%20Request%20-%20GS%20Connect%20Labs"
                className="font-semibold text-corp-blue underline decoration-corp-blue/40 underline-offset-2 hover:text-corp-navy"
              >
                support@gsconnectlabs.com
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

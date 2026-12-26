import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/homepage/Navbar'
import Hero from './components/homepage/Hero'
import Introduction from './components/homepage/Introduction'
import ServicesPreview from './components/homepage/ServicesPreview'
import FeaturedProducts from './components/homepage/FeaturedProducts'
import Industries from './components/homepage/Industries'
import WhyUs from './components/homepage/WhyUs'
import AboutUs from './components/homepage/AboutUs'
import FinalCta from './components/homepage/FinalCta'
import Footer from './components/homepage/Footer'

export default function App() {
  const [selectedService, setSelectedService] = useState('')

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-corp-surface text-corp-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-corp-orange focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-corp-navy-deep"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <Introduction />
          <ServicesPreview onSelectService={setSelectedService} />
          <FeaturedProducts />
          <Industries />
          <WhyUs />
          <AboutUs />
          <FinalCta
            selectedService={selectedService}
            onClearService={() => setSelectedService('')}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

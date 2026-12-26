import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../../data/homepageContent'
import BrandLogo from './ui/BrandLogo'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Switch cleanly to a solid white bar with dark text once scrolled or when mobile menu is open.
  const isLightHeader = scrolled || menuOpen

  // Close mobile menu before scrolling so collapse animation does not cancel anchor scrolling.
  const handleMobileNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    window.setTimeout(() => {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        window.history.replaceState(null, '', href)
      }
    }, 260)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isLightHeader
          ? 'bg-white border-b border-corp-line shadow-corp-nav'
          : 'bg-corp-navy/95 border-b border-white/[0.08]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-[76px] items-center justify-between gap-4"
      >
        <a
          href="#home"
          className={`shrink-0 rounded-sm py-1 ${isLightHeader ? '' : 'focus-on-dark'}`}
          aria-label={`${COMPANY.shortName} — Home`}
        >
          <BrandLogo tone={isLightHeader ? 'light' : 'dark'} />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-sm py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                      isLightHeader
                        ? isActive
                          ? 'text-corp-navy font-semibold focus-visible:ring-corp-blue'
                          : 'text-corp-ink/80 hover:text-corp-navy'
                        : isActive
                          ? 'text-white font-semibold focus-on-dark'
                          : 'text-slate-200 hover:text-white focus-on-dark'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-[2px] h-[2px] transition-opacity duration-150 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      } ${isLightHeader ? 'bg-corp-blue' : 'bg-corp-teal-soft'}`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href="#contact"
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-5 py-2.5 text-[14px] font-semibold transition-colors duration-150 ${
              isLightHeader
                ? 'bg-corp-navy text-white hover:bg-corp-slate'
                : 'bg-corp-blue text-white hover:bg-corp-blue-hover focus-on-dark'
            }`}
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors lg:hidden ${
            isLightHeader
              ? 'border-corp-line-strong bg-white text-corp-navy hover:bg-corp-canvas'
              : 'border-white/25 bg-transparent text-white hover:bg-white/10 focus-on-dark'
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-corp-line bg-white lg:hidden"
          >
            <div className="container-shell flex flex-col py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleMobileNav(e, link.href)}
                    className={`border-b border-corp-line/70 px-1 py-3.5 text-[15px] font-medium transition-colors last:border-b-0 ${
                      isActive
                        ? 'text-corp-blue font-semibold'
                        : 'text-corp-ink hover:text-corp-navy'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="#contact"
                onClick={(e) => handleMobileNav(e, '#contact')}
                className="btn-corp-navy mt-4 w-full"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

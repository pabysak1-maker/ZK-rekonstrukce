import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { smoothScroll, scrollToSection } from '@/lib/smoothScroll'

const navLinks = [
  { label: 'Služby', href: '#sluzby' },
  { label: 'Postup', href: '#postup' },
  { label: 'Reference', href: '#reference' },
  { label: 'Kontakt', href: '#kontakt' },
]

const PHONE = '+420 123 456 789'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-line bg-paper/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="wrap flex h-20 items-center justify-between md:h-24">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              smoothScroll(0)
            }}
            aria-label="KZ Rekonstrukce — na začátek"
          >
            <img
              src="/logo.svg"
              alt="KZ Rekonstrukce"
              className={`h-9 w-auto transition-all duration-300 md:h-11 ${
                scrolled || mobileOpen ? '' : 'brightness-0 invert'
              }`}
            />
          </a>

          {/* desktop */}
          <div className="hidden items-center gap-10 lg:flex">
            <nav className="flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`eyebrow group relative py-2 transition-colors ${
                    scrolled ? 'text-ink-muted hover:text-graphite' : 'text-white hover:text-terra-soft'
                  }`}
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-terra transition-transform duration-300 group-hover:scale-x-100" />
                </button>
              ))}
            </nav>

            <a
              href={`tel:${PHONE.replace(/\s/g, '')}`}
              className={`flex items-center gap-2 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                scrolled ? 'text-graphite hover:text-terra' : 'text-white hover:text-terra-soft'
              }`}
            >
              <Phone className="size-4" strokeWidth={1.5} />
              {PHONE}
            </a>

            {/* over the hero the hero itself carries the CTA — showing a second
                identical button up here just splits the attention */}
            <button
              onClick={() => scrollTo('#kontakt')}
              aria-hidden={!scrolled}
              tabIndex={scrolled ? 0 : -1}
              className={`btn-solid transition-opacity duration-300 ${
                scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              Poptávka zdarma
            </button>
          </div>

          {/* mobile toggle */}
          <button
            className={`lg:hidden ${scrolled || mobileOpen ? 'text-graphite' : 'text-white'}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Zavřít menu' : 'Otevřít menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* full screen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-paper px-6 pt-20 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className="display border-b border-line py-5 text-left text-[2rem] text-graphite"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="mt-10 flex flex-col gap-4">
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="eyebrow text-ink-muted">
                {PHONE}
              </a>
              <button onClick={() => scrollTo('#kontakt')} className="btn-solid w-full">
                Poptávka zdarma
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

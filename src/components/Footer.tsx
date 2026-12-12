import { Instagram, Facebook, Phone } from 'lucide-react'
import { scrollToSection, smoothScroll } from '@/lib/smoothScroll'

const navLinks = [
  { label: 'Služby', href: '#sluzby' },
  { label: 'Reference', href: '#reference' },
  { label: 'Kontakt', href: '#kontakt' },
]

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Phone, href: 'tel:+420****6789', label: 'Telefon' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite-deep">
      <div className="wrap py-14">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              smoothScroll(0)
            }}
            className="inline-flex py-2"
          >
            <img src="/logo.svg" alt="KZ Rekonstrukce" className="h-10 w-auto brightness-0 invert" />
          </a>

          {/* Nav */}
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="eyebrow py-2 text-white/50 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-11 items-center justify-center border border-white/15 text-white/60 transition-colors hover:border-terra hover:text-terra"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-[13px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} KZ Rekonstrukce. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  )
}

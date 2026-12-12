import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { Label } from '@/components/ui/label'
import SectionHeading from '@/components/SectionHeading'
import { Phone, Mail, MapPin, Building2, Instagram, Facebook } from 'lucide-react'
import { HCAPTCHA_SITEKEY, useCompactCaptcha } from '@/lib/hcaptcha'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const captchaRef = useRef<HCaptcha>(null)
  const compactCaptcha = useCompactCaptcha()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!captchaToken) return
    console.log('Contact form:', { ...form, captchaToken })
    setForm({ name: '', email: '', phone: '', message: '' })
    captchaRef.current?.resetCaptcha()
    setCaptchaToken(null)
  }

  return (
    <section
      id="kontakt"
      className="relative isolate overflow-hidden bg-graphite-deep py-24 md:py-32"
    >
      <div className="relative wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-12 h-px w-full bg-white/15" />
          <SectionHeading eyebrow="Kontakt" title="Kontaktujte nás" align="left" tone="dark" />
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5 md:mt-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-paper p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name" className="eyebrow text-ink-muted">
                      Jméno a příjmení *
                    </Label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="field mt-2"
                      placeholder="Jan Novák"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email" className="eyebrow text-ink-muted">
                      Email *
                    </Label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="field mt-2"
                      placeholder="jan@email.cz"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="contact-phone" className="eyebrow text-ink-muted">
                    Telefon *
                  </Label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="field mt-2"
                    placeholder="+420 123 456 789"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-message" className="eyebrow text-ink-muted">
                    Zpráva
                  </Label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="field min-h-32 resize-none mt-2"
                    placeholder="Popište vaši představu, rozsah prací, termín..."
                  />
                </div>

                {HCAPTCHA_SITEKEY && (
                  <HCaptcha
                    ref={captchaRef}
                    sitekey={HCAPTCHA_SITEKEY}
                    reCaptchaCompat={false}
                    size={compactCaptcha ? 'compact' : 'normal'}
                    onVerify={(token) => setCaptchaToken(token)}
                    onExpire={() => setCaptchaToken(null)}
                    onError={() => setCaptchaToken(null)}
                  />
                )}

                <button
                  type="submit"
                  disabled={!captchaToken}
                  className="btn-solid w-full sm:w-auto"
                >
                  Odeslat zprávu
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2"
          >
            <h3 className="text-lg font-normal text-white md:text-xl">Kontaktní údaje</h3>

            <div className="mt-8 flex flex-col gap-6">
              <div className="flex gap-4">
                <Phone className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">Telefon</p>
                  <p className="mt-1 text-[15px] text-white">+420 123 456 789</p>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex gap-4">
                <Mail className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">Email</p>
                  <p className="mt-1 text-[15px] text-white">info@kzrekonstrukce.cz</p>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex gap-4">
                <MapPin className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">Adresa</p>
                  <p className="mt-1 text-[15px] text-white">Ulice 123, Praha</p>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex gap-4">
                <Building2 className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">IČO</p>
                  <p className="mt-1 text-[15px] text-white">12345678</p>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex gap-4">
                <Instagram className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">Instagram</p>
                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block py-1 text-[15px] text-white transition-colors hover:text-terra-soft"
                  >
                    @kzrekonstrukce
                  </a>
                </div>
              </div>

              <div className="h-px w-full bg-white/10" />

              <div className="flex gap-4">
                <Facebook className="mt-1 text-terra-soft" size={18} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="eyebrow text-white/70">Facebook</p>
                  <a
                    href="https://facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block py-1 text-[15px] text-white transition-colors hover:text-terra-soft"
                  >
                    KZ Rekonstrukce
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

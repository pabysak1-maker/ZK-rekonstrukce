import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { scrollToSection } from '@/lib/smoothScroll'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section id="uvod" className="relative isolate min-h-screen w-full overflow-hidden bg-graphite-deep">
      <img
        src="https://picsum.photos/id/1067/1920/1280"
        alt="Stavební práce"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* scrims: a light uniform wash keeps the photo readable, a dark band at
          the bottom carries the headline and a dark band at the top carries the
          navbar — both measured against WCAG AA (>=4.5:1 for the small nav text) */}
      <div className="absolute inset-0 bg-graphite/35" />
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-graphite-deep/95 via-graphite-deep/85 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-graphite-deep via-graphite-deep/90 to-transparent" />

      {/* small uppercase tagline, top right — as in the reference */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute top-28 right-6 hidden items-center gap-3 md:right-10 lg:flex"
      >
        <span className="size-1.5 rounded-full bg-terra" />
        <span className="eyebrow text-white/90">Stavba na klíč</span>
      </motion.div>

      <div className="relative flex min-h-screen flex-col justify-end pt-32 pb-14 md:pb-24">
        <div className="wrap">
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
            <motion.h1
              variants={fade}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="display text-balance text-[clamp(2.1rem,6.6vw,6.4rem)] text-white"
            >
              Stavíme s precizností, rekonstruujeme s vášní
            </motion.h1>

            <motion.p
              variants={fade}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-base leading-relaxed text-white/90 md:text-lg"
            >
              Profesionální stavební práce a rekonstrukce. Od koupelen přes podlahy až po kompletní
              přestavby bytů — vše na klíč s důrazem na kvalitu.
            </motion.p>

            <motion.div
              variants={fade}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <button onClick={() => scrollToSection('#kontakt')} className="btn-solid-invert group">
                Nezávazná poptávka
                <ArrowRight className="arrow-mark size-4" strokeWidth={1.5} />
              </button>
              <button onClick={() => scrollToSection('#sluzby')} className="btn-ghost-invert">
                Naše služby
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

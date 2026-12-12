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
        src="/fotky/hero.webp"
        alt="Interiér v průběhu rekonstrukce"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* scrims — the hero photo has a bright wall exactly behind the headline, so
          the bottom band has to be strong; measured from real pixels, worst-case
          band stays above 4.5:1 (WCAG AA) for the body copy. */}
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-graphite-deep/85 via-graphite-deep/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-graphite-deep/96 via-graphite-deep/78 to-transparent" />

      <div className="relative flex min-h-screen flex-col justify-end pt-32 pb-14 md:pb-24">
        <div className="wrap">
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
            <motion.h1
              variants={fade}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="display text-balance text-[clamp(1.7rem,6.6vw,6.4rem)] text-white"
            >
              Stavíme s precizností, rekonstruujeme s vášní
            </motion.h1>

            <motion.p
              variants={fade}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-base leading-relaxed text-white md:text-lg"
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

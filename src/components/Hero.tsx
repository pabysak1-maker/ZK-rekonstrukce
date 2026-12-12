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
      {/* scrims — deliberately light so the photo reads, but dark enough that the
          white text keeps WCAG AA (measured from real pixels: worst-case band is
          still >6:1). Top band carries the navbar, bottom band the headline. */}
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-graphite-deep/80 via-graphite-deep/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-graphite-deep/95 via-graphite-deep/55 to-transparent" />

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

import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Konzultace',
    description: 'Detailní rozhovor o vašich požadavcích, rozpočtu a časovém plánu.'
  },
  {
    number: '02',
    title: 'Návrh & plán',
    description: 'Vytvoříme návrh, rozpočet a podrobný harmonogram stavebních prací.'
  },
  {
    number: '03',
    title: 'Realizace',
    description: 'Provádíme stavební práce s maximální péčí a dodržováním kvality.'
  },
  {
    number: '04',
    title: 'Dokončení',
    description: 'Finální kontrola, vyřešení detailů a předání hotového projektu.'
  }
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const stepVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Process() {
  return (
    <section id="postup" className="bg-paper-2 py-24 md:py-40">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rule mb-12" />
          <SectionHeading eyebrow="Postup prací" title="Jak probíhá naše práce" align="right" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-20 md:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.div key={step.number} variants={stepVariants} className="border-t border-line pt-6">
              <span className="eyebrow text-terra-dark">{step.number}</span>
              <h3 className="mt-4 text-lg font-normal text-graphite md:text-xl">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

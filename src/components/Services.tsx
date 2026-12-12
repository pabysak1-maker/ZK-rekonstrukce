import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import SectionHeading from '@/components/SectionHeading'
import ServiceModal from './ServiceModal'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const openModal = (title: string) => {
    setSelectedService(title)
    setModalOpen(true)
  }

  return (
    <section id="sluzby" className="bg-paper py-24 md:py-40">
      <div className="wrap">
        <div className="rule mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-16 md:mb-24"
        >
          <SectionHeading
            eyebrow="Naše služby"
            title="Kompletní řešení stavebních prací"
            align="left"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            const serviceNumber = String(idx + 1).padStart(2, '0')

            return (
              <motion.button
                key={service.id}
                type="button"
                variants={cardVariants}
                onClick={() => openModal(service.title)}
                className="group flex w-full flex-col text-left border-t border-line pt-6 pb-2 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite/40"
              >
                <span className="eyebrow text-ink-light">{serviceNumber}</span>

                <Icon size={22} strokeWidth={1.5} className="text-terra mt-6" />

                <h3 className="mt-4 text-lg md:text-xl font-normal text-graphite">
                  {service.title}
                </h3>

                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {service.description}
                </p>

                <span className="mt-6 flex items-center gap-2 eyebrow text-graphite">
                  Poptat
                  <ArrowUpRight className="arrow-mark size-4" strokeWidth={1.5} />
                </span>
              </motion.button>
            )
          })}
        </motion.div>
      </div>

      <ServiceModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        serviceName={selectedService}
      />
    </section>
  )
}

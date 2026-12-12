import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import type { Project } from '@/data/projects'
import SectionHeading from '@/components/SectionHeading'
import ReferenceLightbox from './ReferenceLightbox'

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

export default function References() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const openLightbox = (project: Project) => {
    setSelectedProject(project)
    setLightboxOpen(true)
  }

  return (
    <section id="reference" className="bg-paper py-24 md:py-40">
      <div className="wrap">
        <div className="rule mb-12" />
        <SectionHeading eyebrow="Naše reference" title="Realizované projekty" align="left" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-20"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={cardVariants}>
              <button
                type="button"
                onClick={() => openLightbox(project)}
                className="group block w-full border-t border-line pt-6 text-left"
              >
                {/* Image frame */}
                <div className="overflow-hidden bg-paper-2 aspect-[4/3]">
                  <img
                    src={project.cover.url}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Meta row */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="eyebrow text-terra-dark">{project.type}</span>
                  <span className="eyebrow text-ink-light">{project.year}</span>
                </div>

                <h3 className="mt-2 text-lg md:text-xl font-normal text-graphite transition-colors group-hover:text-terra">
                  {project.title}
                </h3>

                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                {project.scope && (
                  <p className="mt-3 text-[13px] text-ink-light">
                    Rozsah: {project.scope}
                  </p>
                )}

                <span className="mt-5 flex items-center gap-2 eyebrow text-graphite">
                  Zobrazit projekt
                  <ArrowUpRight className="arrow-mark size-4" strokeWidth={1.5} />
                </span>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ReferenceLightbox
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        project={selectedProject}
      />
    </section>
  )
}

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'

interface ReferenceLightboxProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: Project | null
}

export default function ReferenceLightbox({ open, onOpenChange, project }: ReferenceLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!project) return null

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? project.images.length - 1 : i - 1))
  const next = () =>
    setActiveIndex((i) => (i === project.images.length - 1 ? 0 : i + 1))

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v)
        if (!v) setActiveIndex(0)
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border-line bg-paper text-ink sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="display text-xl text-graphite">
            {project.title}{' '}
            <span className="eyebrow text-terra-dark">{project.year}</span>
          </DialogTitle>
        </DialogHeader>

        {/* Main image */}
        <div className="relative overflow-hidden bg-paper-2">
          <img
            src={project.images[activeIndex].url}
            alt={`${project.title} - foto ${activeIndex + 1}`}
            className="aspect-[4/3] w-full object-cover"
          />
          <button
            onClick={prev}
            aria-label="Předchozí"
            className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-graphite/85 text-white backdrop-blur-sm transition-colors hover:bg-graphite"
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={next}
            aria-label="Další"
            className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-graphite/85 text-white backdrop-blur-sm transition-colors hover:bg-graphite"
          >
            <ChevronRight className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 overflow-x-auto py-2">
          {project.images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              className={`flex-shrink-0 border-b-2 transition-opacity ${
                i === activeIndex
                  ? 'border-terra'
                  : 'border-transparent opacity-55 hover:opacity-100'
              }`}
            >
              <img
                src={img.url}
                alt={`Thumbnail ${i + 1}`}
                className="h-16 w-24 object-cover"
              />
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="space-y-4">
          <p className="leading-relaxed text-ink-muted">{project.description}</p>
          <div>
            <h4 className="eyebrow text-terra-dark mb-2">Rozsah prací:</h4>
            <p className="text-sm text-ink-muted">{project.scope}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

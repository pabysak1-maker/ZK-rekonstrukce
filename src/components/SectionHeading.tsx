import { ArrowUpRight } from 'lucide-react'

interface SectionHeadingProps {
  /** small uppercase label above the title */
  eyebrow: string
  /** the section title, rendered as a giant thin uppercase heading */
  title: string
  /** section headings alternate left / right across the page */
  align?: 'left' | 'right'
  /** 'light' on white and light grey grounds, 'dark' on graphite / photographs */
  tone?: 'light' | 'dark'
}

export default function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  tone = 'light',
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  const right = align === 'right'

  return (
    <div className={`flex flex-col ${right ? 'items-end text-right' : 'items-start text-left'}`}>
      <div
        className={`mb-6 flex items-center gap-3 ${right ? 'flex-row-reverse' : ''}`}
      >
        <span className={`h-px w-10 ${dark ? 'bg-white/40' : 'bg-line-strong'}`} />
        <span className={`eyebrow ${dark ? 'text-white/70' : 'text-ink-muted'}`}>{eyebrow}</span>
        <ArrowUpRight className={`size-4 ${dark ? 'text-terra-soft' : 'text-terra'}`} strokeWidth={1.5} />
      </div>

      <h2
        className={`display text-[clamp(2rem,5.5vw,4.5rem)] ${
          dark ? 'text-white' : 'text-graphite'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}

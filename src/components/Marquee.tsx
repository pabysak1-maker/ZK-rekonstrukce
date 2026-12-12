import { services } from '@/data/services'

export default function Marquee() {
  const segment = (
    <div className="flex shrink-0 items-center">
      {services.map((service) => (
        <span key={service.id} className="flex shrink-0 items-center">
          <span className="eyebrow px-8 text-white/60">{service.title}</span>
          <span className="size-1 shrink-0 rounded-full bg-terra" />
        </span>
      ))}
    </div>
  )

  return (
    <div className="overflow-hidden border-y border-white/10 bg-graphite py-5" aria-hidden="true">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee-track {
          display: flex;
          width: max-content;
          white-space: nowrap;
          animation: marquee 60s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>

      <div className="marquee-track">
        {segment}
        {segment}
      </div>
    </div>
  )
}

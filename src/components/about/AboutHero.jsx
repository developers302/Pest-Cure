import { aboutStats } from '../../data/content'

export default function AboutHero() {
  return (
    <section className="relative bg-pc-forest-deep text-white">
      {/* Circular line pattern */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <svg
          className="absolute -right-24 -top-32 h-[520px] w-[520px] opacity-[0.18] sm:h-[640px] sm:w-[640px]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="280" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="220" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="160" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="100" stroke="#00AD3A" strokeWidth="1.5" />
        </svg>
        <svg
          className="absolute -bottom-40 -left-32 h-[480px] w-[480px] opacity-[0.14] sm:h-[580px] sm:w-[580px]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="280" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="210" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="140" stroke="#00AD3A" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 pb-28 pt-20 text-center sm:px-6 sm:pb-32 sm:pt-24 lg:px-8 lg:pt-28">
        <p className="text-sm text-white/90 sm:text-base">
          A trusted name in safe, eco-friendly pest control, Pan India.
        </p>
        <h1 className="mt-5 text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
          Protecting Homes &amp; Businesses From Pests Since{' '}
          <span className="text-pc-green">2001</span>
        </h1>
      </div>

      <div className="relative z-10 mx-auto -mb-16 max-w-7xl px-4 sm:-mb-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white px-4 py-5 text-center shadow-md sm:px-6 sm:py-6"
            >
              <p className="text-2xl font-extrabold text-pc-green sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-pc-muted sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

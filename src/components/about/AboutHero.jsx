import { aboutStats } from '../../data/content'

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F4F8F4]">
      {/* Banner only — video stays in this block so mobile stats sit below it */}
      <div className="relative isolate overflow-hidden bg-pc-forest-deep text-white">
        <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
          <video
            className="h-full w-full object-cover object-center"
            src="/aboutus-banner.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-black/25" />

        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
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

        <div className="relative h-[340px] sm:h-[380px] lg:h-[460px]" />

        {/* Desktop-only overlapping cards */}
        <div className="relative z-10 mx-auto hidden max-w-7xl px-4 lg:block lg:px-8">
          <div className="grid translate-y-1/2 grid-cols-4 gap-6">
            {aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="flex min-h-[145px] min-w-0 flex-col items-center justify-center rounded-2xl border border-[#DDEBE0] bg-white px-4 py-6 text-center"
              >
                <p className="break-words text-4xl font-extrabold leading-tight text-pc-green">
                  {stat.value}
                </p>
                <p className="mt-2 break-words text-base leading-snug text-pc-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden h-20 bg-[#F4F8F4] lg:block" />
      </div>

      {/* Mobile / tablet — cards fully below the banner */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:hidden">
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-h-[112px] min-w-0 flex-col items-center justify-center rounded-2xl border border-[#DDEBE0] bg-white px-2 py-5 text-center shadow-sm sm:min-h-[130px] sm:px-6 sm:py-6"
            >
              <p className="break-words text-2xl font-extrabold leading-tight text-pc-green sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2 break-words text-sm leading-snug text-pc-muted sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

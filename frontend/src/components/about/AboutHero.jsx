import { useEffect, useRef } from 'react'
import { aboutStats } from '../../data/content'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutHero() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    const play = () => {
      const p = video.play()
      if (p?.catch) p.catch(() => {})
    }
    play()
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-[#F4F8F4]">
      {/* Video Banner */}
      <div className="relative isolate overflow-hidden bg-pc-forest-deep text-white">
        <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
          <video
            ref={videoRef}
            className="h-full w-full object-cover object-center"
            src="/aboutus-banner.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
        </div>

        {/* Overlay */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-black/45" />

        {/* Background Graphics */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            className="absolute -right-24 -top-32 h-[520px] w-[520px] opacity-[0.18] sm:h-[640px] sm:w-[640px]"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="280" stroke="var(--color-pc-green)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="220" stroke="var(--color-pc-green)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="160" stroke="var(--color-pc-green)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="100" stroke="var(--color-pc-green)" strokeWidth="1.5" />
          </svg>

          <svg
            className="absolute -bottom-40 -left-32 h-[480px] w-[480px] opacity-[0.14] sm:h-[580px] sm:w-[580px]"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="280" stroke="var(--color-pc-green)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="210" stroke="var(--color-pc-green)" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="140" stroke="var(--color-pc-green)" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative mx-auto flex min-h-[320px] max-w-7xl items-center px-4 py-8 sm:min-h-[400px] sm:px-8 sm:py-12 lg:min-h-[480px] lg:px-8 lg:py-14">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-sm sm:mb-5 sm:px-4 sm:py-2">
              <span className="h-2 w-2 rounded-full bg-pc-green shadow-[0_0_10px_var(--color-pc-green)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-sm">
              Trusted Since 2001
              </span>
            </div>

            <h1 className="text-[28px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-[image:var(--pc-gold-gradient)] bg-clip-text text-transparent">
                Protecting Your Spaces
              </span>
              <span className="mt-1 block text-white sm:mt-2">
                Preserving Your Peace
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/90 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
              For over two decades, Pest Cure® has been delivering reliable,
              professional, and eco-friendly pest management solutions, creating
              healthier and safer spaces for homes and businesses
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-pc-green px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-950/20 transition-all duration-300 hover:-translate-y-1 hover:brightness-105 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-base"
              >
                Get In Touch
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-pc-forest-deep sm:px-6 sm:py-3.5 sm:text-base"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-white/80 sm:mt-8 sm:gap-x-6 sm:text-sm">
              <span>✓ Eco-Friendly Solutions</span>
              <span>✓ Professional Expertise</span>
              <span>✓ Trusted Since 2001</span>
            </div>
          </div>
        </div>

        {/* Desktop Stats */}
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

      {/* Mobile / Tablet Stats */}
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

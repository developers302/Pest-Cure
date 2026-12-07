
import { Mail, MapPin, Phone, UserRound, Globe2 } from 'lucide-react'
import { officeLocations } from '../data/content'
import PlayStoreBadge from './PlayStoreBadge'

const markers = [
  { x: 27, y: 32 },
  { x: 65, y: 25 },
  { x: 73, y: 51 },
  { x: 43, y: 66 },
  { x: 30, y: 76 },
  { x: 57, y: 44 },
]

function AnimatedGlobe() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[380px]">
      <div className="absolute inset-[10%] rounded-full bg-pc-green/10 blur-3xl" />
      <div className="absolute inset-[4%] animate-[spin_35s_linear_infinite] rounded-full border border-pc-green/20" />
      <div className="absolute inset-[9%] animate-[spin_45s_linear_infinite_reverse] rounded-full border border-dashed border-pc-green/30" />

      <div className="relative aspect-square w-[92%] overflow-hidden rounded-full border border-pc-green/30 bg-gradient-to-br from-[#06361D] via-[#087D3C] to-pc-green shadow-[0_0_65px_rgba(0,173,58,0.25)]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_25%,rgba(255,255,255,0.25),transparent_48%)]" />

        <div className="absolute inset-0 animate-[spin_60s_linear_infinite]">
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
            <defs>
              <clipPath id="globeClip">
                <circle cx="200" cy="200" r="198" />
              </clipPath>
            </defs>

            <g clipPath="url(#globeClip)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5">
              <ellipse cx="200" cy="200" rx="198" ry="65" />
              <ellipse cx="200" cy="200" rx="198" ry="125" />
              <ellipse cx="200" cy="200" rx="198" ry="175" />
              <ellipse cx="200" cy="200" rx="65" ry="198" />
              <ellipse cx="200" cy="200" rx="125" ry="198" />
              <ellipse cx="200" cy="200" rx="175" ry="198" />
              <path d="M2 200 H398" />
              <path d="M200 2 V398" />
            </g>

            <g fill="rgba(210,255,210,0.18)" stroke="rgba(255,255,255,0.25)" strokeWidth="1">
              <path d="M75 95 L105 70 L145 78 L158 100 L145 124 L120 130 L108 160 L80 150 L65 120 Z" />
              <path d="M145 175 L170 165 L190 185 L185 220 L165 245 L155 285 L135 265 L125 220 Z" />
              <path d="M235 85 L270 70 L315 88 L335 115 L320 145 L290 150 L270 130 L245 140 L220 115 Z" />
              <path d="M245 170 L280 160 L305 185 L300 225 L280 260 L260 290 L240 260 L225 220 Z" />
              <path d="M315 270 L345 265 L360 290 L345 310 L320 305 Z" />
            </g>
          </svg>
        </div>

        {markers.map((marker, index) => (
          <div
            key={index}
            className="absolute z-10"
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
          >
            <span
              className="absolute -inset-2 animate-ping rounded-full bg-[#B9FFCB]/50"
              style={{ animationDelay: `${index * 0.3}s` }}
            />
            <span className="relative flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-pc-green shadow-[0_0_15px_#B9FFCB]">
              <span className="h-1 w-1 rounded-full bg-white" />
            </span>
          </div>
        ))}
      </div>

      <div className="absolute inset-[4%] animate-[spin_18s_linear_infinite]">
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-pc-green shadow-[0_0_15px_var(--color-pc-green)]" />
      </div>

      <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-pc-green/20 bg-white px-5 py-2.5 shadow-lg">
        <p className="flex items-center gap-2 text-xs font-bold text-[#06361D]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pc-green opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pc-green" />
          </span>
          OUR NETWORK
        </p>
      </div>
    </div>
  )
}

export default function OurLocations() {
  return (
    <section className="overflow-hidden bg-[#F8F9F5] text-[#06361D]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-10">

          {/* LEFT SIDE - ANIMATED GLOBE */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="text-3xl font-extrabold leading-tight text-[#06361D] sm:text-4xl">
              Find Us
              <span className="block text-pc-green">Across Different Locations Pan India.</span>
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-600">
              Wherever you are, our team is ready to help you create a
              safer, cleaner and pest-free environment.
            </p>

            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-pc-green/20 bg-pc-green/10 px-4 py-2 text-xs font-bold tracking-widest text-[#087D3C]">
              <Globe2 className="h-4 w-4" />
              OUR PRESENCE
            </span>

            <div className="mt-1 w-full">
              <AnimatedGlobe />
            </div>

            <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#087D3C]">
              <MapPin className="h-4 w-4" />
              Connecting Our Locations
            </div>

            <div className="mt-5 w-full max-w-sm">
              <PlayStoreBadge />
            </div>
          </div>

          {/* RIGHT SIDE - LOCATION CARDS */}
          <div>
            <div className="mb-7">
              <h2 className="text-2xl font-extrabold text-[#06361D] sm:text-3xl">
                OUR LOCATIONS
              </h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-pc-green" />
              <p className="mt-3 text-sm text-gray-600">
                Get in touch with our offices for assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {officeLocations.map((loc, index) => {
                const isLastCard =
                  index === officeLocations.length - 1 &&
                  officeLocations.length % 3 === 1

                return (
                  <article
                    key={loc.title}
                    className={`group flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5 text-[#202820] shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-pc-green hover:bg-gradient-to-br hover:from-pc-green hover:to-[#06361D] hover:text-white hover:shadow-xl ${
                      isLastCard ? 'xl:col-span-3' : ''
                    }`}
                  >
                    <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#06361D] transition-colors duration-500 group-hover:text-white">
                      {loc.title}
                    </h3>

                    <div className="mt-2 h-0.5 w-9 rounded-full bg-pc-green transition-all duration-300 group-hover:w-14 group-hover:bg-white/80" />

                    <ul
                      className={`mt-5 grid gap-4 text-[13px] text-gray-600 transition-colors duration-500 group-hover:text-white/90 ${
                        isLastCard ? 'xl:grid-cols-3' : 'grid-cols-1'
                      }`}
                    >
                      <li className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                        <span className="break-words leading-relaxed">
                          {loc.address}
                        </span>
                      </li>

                      {loc.contact && (
                        <li className="flex items-start gap-2.5">
                          <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                          <span className="break-words leading-relaxed">
                            {loc.contact}
                          </span>
                        </li>
                      )}

                      {loc.phone && (
                        <li className="flex items-start gap-2.5">
                          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                          <a
                            href={`tel:${loc.phone.replace(/\s|-/g, '')}`}
                            className="break-words leading-relaxed transition hover:underline"
                          >
                            {loc.phone}
                          </a>
                        </li>
                      )}

                      {loc.email && (
                        <li className="flex items-start gap-2.5">
                          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                          <a
                            href={`mailto:${loc.email}`}
                            className="break-all leading-relaxed transition hover:underline"
                          >
                            {loc.email}
                          </a>
                        </li>
                      )}
                    </ul>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


import { Fragment } from 'react'
import { Mail, MapPin, Phone, UserRound, Globe2 } from 'lucide-react'
import { officeLocations } from '../data/content'
import PlayStoreBadge from './PlayStoreBadge'

const markers = [
  { x: 43, y: 27, label: 'Ludhiana' },
  { x: 47, y: 36, label: 'Delhi NCR' },
  { x: 49, y: 38, label: 'Noida / Faridabad' },
  { x: 45, y: 39, label: 'Gurgaon' },
  { x: 41, y: 44, label: 'Jaipur' },
  { x: 35, y: 63, label: 'Mumbai' },
]

function AnimatedGlobe() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[380px]">
      <div className="absolute inset-[10%] rounded-full bg-pc-green/10 blur-3xl" />
      <div className="absolute inset-[4%] animate-[spin_35s_linear_infinite] rounded-full border border-pc-green/20" />
      <div className="absolute inset-[9%] animate-[spin_45s_linear_infinite_reverse] rounded-full border border-dashed border-pc-green/30" />

      <div className="relative aspect-square w-[92%] overflow-hidden rounded-full border border-pc-green/30 bg-gradient-to-br from-[#06361D] via-[#087D3C] to-[#0B6B3A] shadow-[0_0_65px_rgba(0,173,58,0.25)]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_25%,rgba(255,255,255,0.22),transparent_48%)]" />

        <div className="absolute inset-0 animate-[spin_80s_linear_infinite] opacity-40">
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
            <defs>
              <clipPath id="globeClip">
                <circle cx="200" cy="200" r="198" />
              </clipPath>
            </defs>
            <g clipPath="url(#globeClip)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2">
              <ellipse cx="200" cy="200" rx="198" ry="65" />
              <ellipse cx="200" cy="200" rx="198" ry="125" />
              <ellipse cx="200" cy="200" rx="198" ry="175" />
              <ellipse cx="200" cy="200" rx="65" ry="198" />
              <ellipse cx="200" cy="200" rx="125" ry="198" />
              <ellipse cx="200" cy="200" rx="175" ry="198" />
              <path d="M2 200 H398" />
              <path d="M200 2 V398" />
            </g>
          </svg>
        </div>

        <div className="absolute inset-[12%] z-[2] flex items-center justify-center">
          <img
            src="/India-Trusted-Green-Service-Map.png"
            alt="India map — Pest Cure® pan India presence"
            className="h-full w-full object-contain drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] animate-[pc-map-blink_2.2s_ease-in-out_infinite]"
          />
        </div>

        {markers.map((marker, index) => (
          <div
            key={marker.label}
            title={marker.label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
          >
            <span
              className="absolute -inset-2 animate-ping rounded-full bg-[#FFE082]/60"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
            <span className="relative flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-[#D4AF37] shadow-[0_0_12px_#FFE082]">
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

        <div className="mb-8 text-center">
          <h2 className="pc-eyebrow text-center">
            OUR LOCATIONS
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.5fr] lg:gap-8">

          {/* LEFT SIDE - ANIMATED GLOBE */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="text-base font-extrabold  tracking-[0.18em] text-[#06361D] sm:text-lg">
              FIND US
              <span className="block text-pc-green">
                Across multiple locations Pan India
              </span>
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-600">
              Wherever you are, our team is ready to help you create a
              safer, cleaner and pest-free environment
            </p>

            {/* <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-pc-green/20 bg-pc-green/10 px-4 py-2 text-xs font-bold tracking-widest text-[#087D3C]">
              <Globe2 className="h-4 w-4" />
              OUR PRESENCE
            </span> */}

            <div className="mt-1 w-full lg:mt-[110px]">
              <AnimatedGlobe />
            </div>

            <div className="mt-5 flex w-full max-w-sm flex-col items-center justify-center self-center">
              <PlayStoreBadge large stacked className="items-center text-center" />
            </div>
          </div>

          {/* RIGHT SIDE - LOCATION CARDS */}
          <div className="min-w-0">

            {/* Delhi Corporate Office */}
            {officeLocations.slice(0, 1).map((loc) => (
              <article
                key={loc.title}
                className="group mb-7 flex min-w-0 flex-col rounded-2xl border border-[#0B6B3A]/20 bg-white p-6 text-[#202820] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-pc-green hover:bg-gradient-to-br hover:from-pc-green hover:to-[#06361D] hover:text-white hover:shadow-xl"
              >
                <h3 className="whitespace-nowrap text-[13px] font-extrabold uppercase tracking-wide text-[#06361D] transition-colors duration-500 group-hover:text-white sm:text-sm xl:text-[12px] 2xl:text-sm">
                  {loc.title}
                </h3>

                <div className="mt-2 h-0.5 w-12 rounded-full bg-pc-green transition-all duration-300 group-hover:w-16 group-hover:bg-white/80" />

                <ul className="mt-5 grid grid-cols-1 gap-4 text-[13px] text-gray-600 transition-colors duration-500 group-hover:text-white/90 sm:grid-cols-[1.4fr_1fr]">

                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                    <span className="break-words leading-relaxed">
                      {loc.address}
                    </span>
                  </li>

                  <li className="flex flex-col gap-2">

                    {loc.contact && (
                      <span className="flex items-start gap-2.5">
                        <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                        <span className="break-words leading-relaxed">
                          {loc.contact}
                        </span>
                      </span>
                    )}

                    {loc.phone && (
                      <span className="flex items-start gap-2.5">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                        <a
                          href={`tel:${loc.phone.replace(/\s|-/g, '')}`}
                          className="break-words leading-relaxed transition hover:underline"
                        >
                          {loc.phone}
                        </a>
                      </span>
                    )}

                    {loc.email && (
                      <span className="flex min-w-0 items-start gap-2.5">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                        <a
                          href={`mailto:${loc.email}`}
                          className="whitespace-nowrap text-[13px] leading-relaxed tracking-normal transition hover:underline"
                        >
                          {loc.email}
                        </a>
                      </span>
                    )}

                  </li>
                </ul>
              </article>
            ))}

            {/* Service Offices */}
            <div className="mb-4 hidden grid-cols-1 gap-5 sm:grid sm:grid-cols-2 xl:grid-cols-3">
              <div className="flex w-max max-w-none flex-col items-center justify-self-center sm:col-start-2 xl:col-start-2">
                <h3 className="whitespace-nowrap text-[15px] font-extrabold uppercase tracking-wide text-[#06361D] sm:text-base xl:text-[15px] 2xl:text-base">
                  Service Offices
                </h3>
                <div className="mt-2 h-0.5 w-9 rounded-full bg-pc-green" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1.08fr))]">

              {officeLocations.slice(1).map((loc, index) => (
                <Fragment key={loc.title}>

                  {index === 1 && (
                    <div className="sm:hidden">
                      <h3 className="whitespace-nowrap text-[15px] font-extrabold uppercase tracking-wide text-[#06361D]">
                        Service Offices
                      </h3>
                      <div className="mt-2 h-0.5 w-9 rounded-full bg-pc-green" />
                    </div>
                  )}

                  <article
                    className="group flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5 text-[#202820] shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-pc-green hover:bg-gradient-to-br hover:from-pc-green hover:to-[#06361D] hover:text-white hover:shadow-xl"
                  >
                    <h4 className="whitespace-nowrap text-[13px] font-extrabold uppercase tracking-wide text-[#06361D] transition-colors duration-500 group-hover:text-white sm:text-sm xl:text-[12px] 2xl:text-sm">
                      {loc.title}
                    </h4>

                    <div className="mt-2 h-0.5 w-9 rounded-full bg-pc-green transition-all duration-300 group-hover:w-14 group-hover:bg-white/80" />

                    <ul className="mt-5 grid grid-cols-1 gap-3.5 text-[13px] text-gray-600 transition-colors duration-500 group-hover:text-white/90">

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
                        <li className="flex min-w-0 items-start gap-2.5">
                          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pc-green transition-colors duration-500 group-hover:text-white" />
                          <a
                            href={`mailto:${loc.email}`}
                            className="whitespace-nowrap text-[13px] leading-relaxed tracking-normal transition hover:underline"
                          >
                            {loc.email}
                          </a>
                        </li>
                      )}

                    </ul>
                  </article>

                </Fragment>
              ))}

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

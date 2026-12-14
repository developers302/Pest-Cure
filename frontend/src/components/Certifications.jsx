import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { certificates } from '../data/certificates'

const badges = [
  'ISO Certified',
  'FSSAI',
  'Govt. of NCT',
  'APMA',
  'FIPP',
]

export default function Certifications() {
  const preview = certificates.slice(0, 4)

  return (
    <section id="certifications" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px flex-1 max-w-[140px] bg-[#0B6B3A]/20 sm:block" />
            <span className="inline-flex rounded-full bg-[#06361D] px-6 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-white shadow-sm sm:text-sm">
              Certifications
            </span>
            <span className="hidden h-px flex-1 max-w-[140px] bg-[#0B6B3A]/20 sm:block" />
          </div>

          <h2 className="pc-heading mt-4">
            Accreditations That Reflect Our Professional Standards.
          </h2>
          <p className="mx-auto mt-2.5 max-w-3xl text-sm text-pc-muted sm:text-base">
            Professional Accreditations and Quality Certifications That Reflect
            Our Commitment to Excellence.
          </p>
        </div>

        {/* Golden pill badges with dark-green checkmark circles */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F6D778] to-[#E7BE4C] px-5 py-2.5 text-sm font-extrabold text-[#1A1A1A] shadow-sm ring-1 ring-[#D4AF37]/40"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#06361D] text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((item) => (
            <div
              key={item.src}
              className="rounded-2xl border border-black/5 bg-pc-mint p-4"
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-black/5 bg-white p-3 shadow-sm">
                <img
                  src={item.src}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium text-pc-forest-text">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/certificates"
            className="inline-flex items-center gap-2 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
          >
            View All Certificates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

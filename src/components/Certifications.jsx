import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { certificates } from '../data/certificates'

export default function Certifications() {
  const preview = certificates.slice(0, 4)

  return (
    <section id="certifications" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="text-left">
          <p className="pc-eyebrow">Certifications</p>
          <h2 className="pc-heading max-w-5xl text-balance">
            Accreditations That Reflect Our Professional Standards.
          </h2>
          <p className="mt-3 max-w-3xl text-pc-muted">
            Professional Accreditations and Quality Certifications That Reflect
            Our Commitment to Excellence.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {[
            'ISO Certified',
            'FSSAI',
            'Govt. of NCT',
            'APMA',
            'FIPP',
          ].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full bg-pc-green px-4 py-2 text-sm font-semibold text-white"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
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
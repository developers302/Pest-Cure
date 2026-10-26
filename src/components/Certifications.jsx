import { Check } from 'lucide-react'
import { dummy } from '../data/content'

const certs = [
  'Certificate of Conformance',
  'IPCA Membership',
  'Certificate of Participation',
]

export default function Certifications() {
  return (
    <section id="certifications" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
            Certifications
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            Standards That Stand Behind Our Service.
          </h2>
          <p className="mt-3 text-pc-muted">
            A commitment to quality, professional practice and continuous care.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {['ISO 9001:2015', 'IPCA'].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full bg-pc-green px-4 py-2 text-sm font-semibold text-white"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {certs.map((title, i) => (
            <div
              key={title}
              className="rounded-2xl border border-black/5 bg-pc-mint p-4"
            >
              <div className="overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm">
                <img
                  src={`${dummy.cert}&sig=${i + 20}`}
                  alt={title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium text-pc-forest-text">
                {title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

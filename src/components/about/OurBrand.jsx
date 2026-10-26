import { Leaf } from 'lucide-react'
import { dummy } from '../../data/content'

export default function OurBrand() {
  return (
    <section className="bg-pc-mint-alt pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
              Our Brand
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
              Safe. Eco-friendly. Effective.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-pc-body">
              <p>
                At Pestcure, peace of mind comes first. We believe every home and
                workplace deserves protection that is thorough, responsible and
                built around the people who live and work there.
              </p>
              <p>
                Our approach is environment-first — thoughtful prevention, safer
                treatments and solutions shaped for each space. From Delhi NCR to
                Pan India, we bring the same careful standard of care.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-pc-green">
              <Leaf className="h-5 w-5" strokeWidth={2} />
              <p className="font-bold">Healthier spaces. Thoughtful care.</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src={dummy.aboutTeam}
              alt="Pest Cure team"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

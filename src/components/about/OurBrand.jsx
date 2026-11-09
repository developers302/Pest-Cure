
import { ShieldCheck } from 'lucide-react'
import { dummy } from '../../data/content'

export default function OurBrand() {
  return (
<section className="bg-pc-mint-alt pt-6 sm:pt-5">
<div className="mx-auto max-w-7xl px-4 pb-6 pt-0 sm:px-6 sm:pb-7 lg:px-8 lg:pb-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            {/* <p className="pc-eyebrow">Our Brand</p> */}

            <h2 className="pc-heading">Safe. Eco-friendly. Effective.</h2>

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
              <ShieldCheck className="h-5 w-5" strokeWidth={2} />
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

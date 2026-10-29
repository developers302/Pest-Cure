import { Eye, ShieldCheck } from 'lucide-react'
import { dummy } from '../../data/content'

export default function MissionVision() {
  return (
    <section className="relative isolate w-full overflow-hidden">
      {/* Original background image without color overlay */}
      <div className="absolute inset-0 -z-20">
        <img
          src={dummy.missionVision}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white sm:text-xs">
          Mission &amp; Vision
        </p>

        <h2 className="mt-3 whitespace-normal text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:whitespace-nowrap lg:text-[34px]">
          A shared purpose. A healthier future.
        </h2>

        {/* Mission and Vision cards */}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-white/30 bg-transparent p-5 sm:p-6">
            <div className="mb-3 flex h-8 w-8 items-center justify-center text-white">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
            </div>

            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Mission
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-white sm:text-[15px]">
              To deliver safe, eco-friendly and effective pest management
              solutions tailored to the unique needs of every customer.
            </p>
          </article>

          <article className="rounded-xl border border-white/30 bg-transparent p-5 sm:p-6">
          <div className="mb-3 flex h-8 w-8 items-center justify-center text-white">
  <Eye className="h-5 w-5" strokeWidth={1.5} />
</div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Vision
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-white sm:text-[15px]">
              To be India&apos;s most trusted pest control brand, where every
              home and workplace is healthy, safe and pest-free.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
import { Leaf, ShieldCheck } from 'lucide-react'
import { dummy } from '../../data/content'

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={dummy.process}
          alt=""
          className="h-full w-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-pc-forest-deep/85" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
          Mission &amp; Vision
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          A shared purpose. A healthier future.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              To deliver safe, eco-friendly and effective pest management
              solutions tailored to the unique needs of every customer.
            </p>
          </article>

          <article className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-8">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white">
              <Leaf className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              To be India&apos;s most trusted pest control brand, where every
              home and workplace is healthy, safe and pest-free.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

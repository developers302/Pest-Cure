import { ShieldCheck } from 'lucide-react'
import { dummy, processSteps } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="bg-pc-sage">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
            Our Process
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            A Clear Plan. From First Call To Follow-Up.
          </h2>
          <p className="mt-3 text-pc-muted">
            Seven thoughtful steps to a healthier, pest-free environment.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={dummy.process}
                alt="Professional pest control treatment"
                className="aspect-[3/4] w-full object-cover lg:aspect-auto lg:min-h-[640px]"
              />
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-pc-forest-deep p-5 text-white shadow-lg sm:inset-x-6 sm:bottom-6 sm:p-6">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="font-bold">Professional care. Personal attention.</p>
              <p className="mt-1 text-sm text-white/75">
                The right solution starts with understanding your space.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-xl border border-black/5 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-sm font-bold text-pc-green">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-bold text-pc-green">{step.title}</h3>
                  <p className="mt-1 text-sm text-pc-muted">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

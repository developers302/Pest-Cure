import { ShieldCheck } from 'lucide-react'
import { dummy, processSteps } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Process() {
  return (
    <section id="process" className="bg-pc-sage">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pt-10 lg:pb-10">
        <div>
          <p className="pc-eyebrow text-base sm:text-lg">
            Our Process
          </p>

          <h2 className="mt-3 text-[36px] font-extrabold capitalize leading-[120%] tracking-[-0.03em] text-[#2B8F43] sm:text-[48px] lg:whitespace-nowrap lg:text-[64px]">
            A Clear Plan. From First Call To Follow-Up.
          </h2>

          <p className="mt-3 max-w-2xl text-pc-muted">
            Seven thoughtful steps to a healthier, pest-free environment.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-8">
          {/* Image - reduced height, without cropping */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={dummy.process}
                alt="Professional pest control treatment"
                className="block h-auto max-h-[620px] w-full rounded-3xl object-contain object-top lg:max-h-[700px]"              />
            </div>

            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-pc-forest-deep p-4 text-white shadow-lg sm:inset-x-5 sm:bottom-5 sm:p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <p className="font-bold">
                Professional care. Personal attention.
              </p>

              <p className="mt-1 text-sm text-white/75">
                The right solution starts with understanding your space.
              </p>
            </div>
          </div>

          {/* Process steps */}
          <div className="flex flex-col gap-3">
            {processSteps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 60} direction="right">
                <div className="flex gap-4 rounded-xl border border-black/5 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-sm font-bold text-pc-green">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div>
                    <h3 className="font-bold text-pc-green">
                      {step.title}
                    </h3>

                    <p className="mt-1 text-sm text-pc-muted">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

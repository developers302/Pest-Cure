import { ArrowRight } from 'lucide-react'
import { spaceOptions } from '../../data/services'
import { countServicesForSpace } from '../../data/subServices'
import ScrollReveal from '../ScrollReveal'
import ServiceIcon from './ServiceIcons'

export default function SpaceStep({ onSelect }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-left">
        <h2 className="text-[26px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize text-pc-forest-text sm:text-[36px] lg:text-[44px]">
          Where Do You Need Pest Control?
        </h2>
        <p className="mt-2 text-sm text-pc-muted sm:text-base">
          Choose the kind of space to get started.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
        {spaceOptions.map((space, index) => {
          const count = countServicesForSpace(space.id)
          return (
            <ScrollReveal key={space.id} delay={index * 60}>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onSelect(space.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#D3E6D8] bg-white text-left transition hover:border-pc-green/50 hover:shadow-lg"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-pc-mint sm:aspect-[16/8]">
                  <img
                    src={space.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green">
                      <ServiceIcon name={space.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold text-pc-forest-text sm:text-xl">
                        {space.title}
                      </h3>
                      <p className="text-xs font-semibold text-pc-green">
                        {count} service{count === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-pc-muted">
                    {space.desc}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-pc-green">
                    Choose {space.title}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          )
        })}
      </div>
    </div>
  )
}

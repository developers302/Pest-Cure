import { spaceOptions } from '../../data/services'
import ScrollReveal from '../ScrollReveal'
import ServiceIcon from './ServiceIcons'

export default function SpaceStep({ onSelect }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-left">
        <h2 className="pc-heading-dark text-[26px] sm:text-[36px] lg:text-[44px]">
          Where Do You Need Pest Control?
        </h2>
        <p className="mt-2 text-sm text-pc-muted sm:text-base">
          Choose the kind of space to get started.
        </p>
      </div>

      <div className="mt-5 grid items-start gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
        {spaceOptions.map((space, index) => (
          <ScrollReveal key={space.id} delay={index * 60}>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onSelect(space.id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="group flex w-full flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#D3E6D8] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-pc-green/60 hover:shadow-lg"
            >
              <div className="grid max-h-0 grid-rows-[0fr] overflow-hidden opacity-0 transition-all duration-400 ease-out group-hover:max-h-[260px] group-hover:grid-rows-[1fr] group-hover:opacity-100">
                <div className="min-h-0">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-pc-mint sm:aspect-[16/8]">
                    <img
                      src={space.image}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green transition group-hover:bg-pc-green group-hover:text-white">
                    <ServiceIcon name={space.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-extrabold text-pc-forest-text sm:text-xl">
                    {space.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-pc-muted">
                  {space.desc}
                </p>

                <span className="mt-4 inline-flex w-fit rounded-full bg-pc-green px-4 py-2 text-sm font-bold text-white transition group-hover:bg-[#06361D]">
                  Select
                </span>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

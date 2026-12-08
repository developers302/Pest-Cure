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
          Choose the kind of space to get started. Hover to preview each option.
        </p>
      </div>

      <div className="mt-5 grid items-start gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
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
              className="group flex w-full flex-col overflow-hidden rounded-2xl border border-transparent bg-transparent text-left transition duration-300 hover:border-[#D3E6D8] hover:bg-white hover:shadow-lg"
            >
              <div className="grid max-h-0 grid-rows-[0fr] overflow-hidden opacity-0 transition-all duration-400 ease-out group-hover:max-h-[280px] group-hover:grid-rows-[1fr] group-hover:opacity-100">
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

              <div className="flex flex-1 flex-col px-1 py-3 transition group-hover:p-4 sm:group-hover:p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-0 w-0 scale-75 items-center justify-center overflow-hidden rounded-full bg-pc-mint-soft text-pc-green opacity-0 transition-all duration-300 group-hover:h-9 group-hover:w-9 group-hover:scale-100 group-hover:opacity-100">
                    <ServiceIcon name={space.icon} className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-extrabold text-pc-forest-text sm:text-xl">
                    {space.title}
                  </h3>
                </div>

                <p className="mt-1 text-sm leading-relaxed text-pc-muted group-hover:mt-2">
                  {space.desc}
                </p>

                <span className="mt-0 max-h-0 overflow-hidden rounded-full bg-pc-green px-4 py-0 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover:mt-4 group-hover:max-h-12 group-hover:py-2 group-hover:opacity-100">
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

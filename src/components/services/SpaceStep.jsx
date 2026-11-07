import { ArrowRight } from 'lucide-react'
import { spaceOptions } from '../../data/services'
import ScrollReveal from '../ScrollReveal'
import ServiceIcon from './ServiceIcons'

export default function SpaceStep({ onSelect }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-left">
        <h2 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize text-pc-forest-text sm:text-[48px] lg:text-[56px]">
          Where Do You Need Pest Control?
        </h2>
        <p className="mt-3 text-base text-pc-muted sm:text-lg">
          Choose the kind of space to get started.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
        {spaceOptions.map((space, index) => (
          <ScrollReveal key={space.id} delay={index * 80}>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            
              onSelect(space.id)
            
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }}
            className="group flex h-full min-h-[420px] w-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#D3E6D8] bg-white text-left transition hover:border-pc-green/50 hover:shadow-lg sm:min-h-[440px]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-pc-mint">
              <img
                src={space.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green">
                  <ServiceIcon name={space.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-2xl font-extrabold text-pc-forest-text">
                  {space.title}
                </h3>
              </div>

              <p className="mt-3 text-[15px] leading-relaxed text-pc-muted">
                {space.desc}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-pc-green">
                Choose {space.title}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

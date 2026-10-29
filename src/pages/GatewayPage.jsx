
import { Link } from 'react-router-dom'
import { ArrowRight, LayoutGrid, Phone, Search, Shield } from 'lucide-react'

const cards = [
  {
    to: '/home',
    icon: Shield,
    title: 'Get to know us',
   
  },
  {
    to: '/services',
    icon: Search,
    title: 'I have a specific pest problem',

  },
  {
    to: '/products',
    icon: LayoutGrid,
    title: 'Show me all your Products',

  },
  {
    to: '/contact',
    icon: Phone,
    title: 'I want to book an inspection now',
  },
]

export default function GatewayPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12 font-sans sm:px-6 lg:px-8">

      {/* Background image without overlay or shadow */}
      <div className="absolute inset-0">
        <img
          src="/home/ForkPage.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center text-white">

        {/* Logo */}
        <div className="mb-6 flex flex-col items-center sm:mb-10">
          <img
            src="/home/Pestcure%20logo%20new.png"
            alt="Pest Cure"
            className="h-24 w-auto object-contain sm:h-28"
          />

          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/80">
            Pest Control, Done Right.
          </p>
        </div>

        {/* Heading */}
        <h1 className="max-w-3xl text-3xl font-extrabold capitalize tracking-tight sm:text-4xl lg:text-5xl">
          What Brings You Here Today?
        </h1>

        <p className="mt-3 text-base text-white/85 sm:text-lg">
          We&apos;ll take you exactly where you need to go.
        </p>

        {/* Cards */}
        <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon

            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex min-h-[200px] flex-col rounded-xl border border-white/15 bg-[#5B9F75]/90 p-5 text-left transition-colors duration-200 hover:bg-[#68AA81]/95"
              >
                {/* Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/15 text-white">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.75}
                  />
                </div>

                {/* Title */}
                <h2 className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
                  {card.title}
                </h2>

                {/* Description */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">
                  {card.desc}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex justify-end">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors group-hover:bg-white/15 group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

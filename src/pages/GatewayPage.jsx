import { Link } from 'react-router-dom'
import { ArrowRight, LayoutGrid, Phone, Search, Shield } from 'lucide-react'

const cards = [
  {
    to: '/home',
    icon: Shield,
    title: 'Get to know us',
    desc: 'Our story, certifications, and the team behind Pestcure',
  },
  {
    to: '/services',
    icon: Search,
    title: 'I have a specific pest problem',
    desc: 'Identify your pest and find the right treatment',
  },
  {
    to: '/products',
    icon: LayoutGrid,
    title: 'Show me all your services',
    desc: 'Browse residential and commercial offerings',
  },
  {
    to: '/contact',
    icon: Phone,
    title: 'I want to book an inspection now',
    desc: 'Fast, no-fuss booking in under 2 minutes',
  },
]

export default function GatewayPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12 font-sans sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <img
          src="/home/ForkPage.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pc-forest-deep/92 via-pc-forest-deep/85 to-pc-green-mid/80" />
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center text-white">
        <div className="mb-10 flex flex-col items-center">
          <img
            src="/home/Pestcure%20logo%20new.png"
            alt="Pest Cure"
            className="h-24 w-auto object-contain drop-shadow-lg sm:h-28"
          />
          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
            Pest Control, Done Right.
          </p>
        </div>

        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          What brings you here today?
        </h1>
        <p className="mt-3 text-base text-white/85 sm:text-lg">
          We&apos;ll take you exactly where you need to go.
        </p>

        <div className="mt-12 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex min-h-[200px] flex-col rounded-2xl border border-white/20 bg-white/10 p-5 text-left backdrop-blur-md transition hover:-translate-y-1 hover:border-pc-green/60 hover:bg-white/15 hover:shadow-xl"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h2 className="mt-5 text-lg font-bold leading-snug text-white">
                  {card.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">
                  {card.desc}
                </p>
                <div className="mt-4 flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition group-hover:border-pc-green group-hover:bg-pc-green">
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


import { Link } from 'react-router-dom'
import {
  Bug,
  CheckCircle2,
  LayoutGrid,
  Phone,
  Search,
  Shield,
  Sparkles,
} from 'lucide-react'
import { phones } from '../data/content'

const cards = [
  {
    to: '/home',
    icon: Shield,
    title: 'Discover The World of Pest Cure',
    desc: 'Our Vision, Values & Approach',
    accent: 'from-[#0B6B3A] to-pc-green',
  },
  {
    to: '/services',
    icon: Search,
    title: 'PestCure Services',
    desc: 'I am experiencing a pest infestation',
    accent: 'from-[#06361D] to-[#0B6B3A]',
  },
  {
    to: '/products',
    icon: LayoutGrid,
    title: 'Products @ PestCure',
    desc: 'Explore Our Solutions Portfolio',
    accent: 'from-[#0B6B3A] to-[#2B8F43]',
  },
  {
    to: '/contact',
    icon: Phone,
    title: 'Talk to Experts',
    desc: 'Request an Expert Evaluation',
    accent: 'from-pc-green to-[#0B6B3A]',
  },
]

const trust = [
  { label: 'Since 2001', icon: CheckCircle2 },
  { label: 'ISO 9001 Certified', icon: Shield },
  { label: 'Pan India Care', icon: Sparkles },
  { label: 'Eco-Friendly Treatment', icon: Bug },
]

export default function GatewayPage() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden px-4 py-5 font-sans sm:px-6 sm:py-7 lg:px-8">

      <style>
        {`
          @keyframes pestcureLogoMove {
            0% {
              opacity: 0;
              transform: translateY(38vh) scale(1.8);
              filter: blur(5px);
            }
            15% {
              opacity: 1;
              filter: blur(0);
            }
            55% {
              opacity: 1;
              transform: translateY(38vh) scale(1.8);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
              filter: blur(0);
            }
          }

          @keyframes pestcureReveal {
            from {
              opacity: 0;
              transform: translateY(18px);
              filter: blur(3px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
              filter: blur(0);
            }
          }

          .pestcure-logo-intro {
            transform-origin: center;
            animation: pestcureLogoMove 1.8s cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .pestcure-reveal {
            opacity: 0;
            animation: pestcureReveal 650ms ease-out both;
          }

          .pestcure-reveal-1 { animation-delay: 1.65s; }
          .pestcure-reveal-2 { animation-delay: 1.85s; }
          .pestcure-reveal-3 { animation-delay: 2.05s; }
          .pestcure-reveal-4 { animation-delay: 2.25s; }
          .pestcure-reveal-5 { animation-delay: 2.45s; }
          .pestcure-reveal-6 { animation-delay: 2.65s; }

          @media (prefers-reduced-motion: reduce) {
            .pestcure-logo-intro,
            .pestcure-reveal {
              opacity: 1;
              animation: none;
              filter: none;
              transform: none;
            }
          }
        `}
      </style>

      {/* Background — gray overlay (no green cast) */}
      <div className="absolute inset-0">
        <img
          src="/home/ForkPage.png"
          alt=""
          className="h-full w-full object-cover grayscale-[35%] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/55 via-neutral-800/50 to-neutral-950/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center text-white">

        {/* Logo → gateway home */}
        <div className="mb-5 flex w-full flex-col items-center sm:mb-6">
          <Link
            to="/"
            className="pestcure-logo-intro rounded-2xl bg-white/10 p-3 shadow-[0_15px_45px_rgba(0,0,0,0.18)] ring-1 ring-white/25 backdrop-blur-sm sm:p-4"
            aria-label="Pest Cure gateway"
          >
            <img
              src="/home/Pestcure logo new.png"
              alt="Pest Cure"
              className="h-20 w-auto object-contain sm:h-24 lg:h-28"
            />
          </Link>
        </div>

        {/* Main Heading */}
        <h1 className="pestcure-reveal pestcure-reveal-2 w-full max-w-3xl text-xl font-extrabold capitalize leading-tight tracking-tight sm:text-3xl lg:text-4xl">
          What Brings You Here Today?
        </h1>

        <p className="pestcure-reveal pestcure-reveal-3 mt-2 max-w-2xl px-2 text-xs leading-relaxed text-white/85 sm:text-sm lg:text-base">
          Choose a path — we&apos;ll take you exactly where you need to go.
        </p>

        {/* Navigation Cards */}
        <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon

            return (
              <Link
                key={card.to}
                to={card.to}
                style={{
                  animationDelay: `${2.45 + index * 0.16}s`,
                }}
                className="pestcure-reveal group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/25 bg-black/30 p-4 text-left shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-white/50 hover:bg-black/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] sm:p-5"
              >
                {/* Top Accent */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent} opacity-90`}
                />

                {/* Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 transition group-hover:scale-110 group-hover:bg-pc-green">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                {/* Card Title */}
                <h2 className="mt-3 text-base font-extrabold leading-snug text-white sm:text-lg">
                  {card.title}
                </h2>

                {/* Description */}
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                  {card.desc}
                </p>

                <span className="mt-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-[#06361D] transition group-hover:bg-pc-green group-hover:text-white">
                  Select
                </span>
              </Link>
            )
          })}
        </div>

        {/* Trust Badges - Below All Four Cards */}
        <div className="pestcure-reveal pestcure-reveal-5 mt-5 flex w-full flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3">
          {trust.map((item) => {
            const Icon = item.icon

            return (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3.5 py-2 text-[11px] font-semibold text-white backdrop-blur-sm sm:px-4 sm:text-xs"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-white"
                  strokeWidth={2.25}
                />
                {item.label}
              </span>
            )
          })}
        </div>

        {/* Contact */}
        <p
          className="pestcure-reveal mt-5 text-center text-xs text-white/80 sm:text-sm"
          style={{ animationDelay: '3.2s' }}
        >
          Need help now?{' '}
          <a
            href={`tel:${phones[0].replace(/\s|-/g, '')}`}
            className="inline-block font-semibold text-white underline decoration-white underline-offset-4 transition hover:text-white/70"
          >
            Call {phones[0]}
          </a>
        </p>

      </div>
    </div>
  )
}

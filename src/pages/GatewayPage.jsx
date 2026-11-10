import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  LayoutGrid,
  Phone,
  Search,
  Shield,
  Sparkles,
} from 'lucide-react'

const cards = [
  {
    to: '/home',
    icon: Shield,
    title: 'Get To Know Us',
    desc: 'Our Vision, Values & Approach',
    accent: 'from-[#0B6B3A] to-[#00AD3A]',
  },
  {
    to: '/services',
    icon: Search,
    title: 'I Have A Pest Problem',
    desc: 'I am experiencing a pest infestation.',
    accent: 'from-[#06361D] to-[#0B6B3A]',
  },
  {
    to: '/products',
    icon: LayoutGrid,
    title: 'Show Me Products',
    desc: 'Explore Our Solutions Portfolio',
    accent: 'from-[#0B6B3A] to-[#2B8F43]',
  },
  {
    to: '/contact',
    icon: Phone,
    title: 'Book An Inspection',
    desc: 'Request an Expert Evaluation',
    accent: 'from-[#00AD3A] to-[#0B6B3A]',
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
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden px-4 py-4 font-sans sm:px-6 sm:py-5 lg:px-8 lg:py-5">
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

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/home/ForkPage.png"
          alt=""
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#06361D]/55 via-[#06361D]/72 to-[#041f11]/92" />

        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(0,173,58,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,173,58,0.25), transparent 45%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center text-white">
        {/* Logo and Tagline */}
        <div className="mb-3 flex w-full flex-col items-center sm:mb-4">
          <div className="pestcure-logo-intro rounded-2xl bg-white/10 p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] ring-1 ring-white/20 backdrop-blur-md sm:p-3">
            <img
              src="/home/Pestcure-white-logo.png"
              alt="Pest Cure"
              className="h-12 w-auto object-contain sm:h-14 lg:h-16"
            />
          </div>

          <p className="pestcure-reveal pestcure-reveal-1 mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
            Pest Control, Done Right.
          </p>

          <p className="pestcure-reveal pestcure-reveal-2 mt-1 w-full max-w-3xl px-1 text-xs leading-relaxed text-white/75 sm:text-sm">
            Safe, eco-friendly pest care for homes and businesses across Delhi NCR and Pan India.
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="pestcure-reveal pestcure-reveal-2 w-full max-w-3xl text-xl font-extrabold capitalize leading-tight tracking-tight sm:text-3xl lg:text-4xl">
          What Brings You Here Today?
        </h1>

        <p className="pestcure-reveal pestcure-reveal-3 mt-2 max-w-2xl px-2 text-xs leading-relaxed text-white/85 sm:text-sm lg:text-base">
          Choose a path — we&apos;ll take you exactly where you need to go.
        </p>

        {/* Trust Badges */}
        <div className="pestcure-reveal pestcure-reveal-4 mt-3 flex w-full flex-wrap items-center justify-center gap-2 sm:mt-4 sm:gap-2.5">
          {trust.map((item) => {
            const Icon = item.icon

            return (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm sm:text-xs"
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0 text-pc-green"
                  strokeWidth={2.25}
                />
                {item.label}
              </span>
            )
          })}
        </div>

        {/* Navigation Cards */}
        <div className="mt-4 grid w-full grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon

            return (
              <Link
                key={card.to}
                to={card.to}
                style={{
                  animationDelay: `${2.45 + index * 0.16}s`,
                }}
                className="pestcure-reveal group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3.5 text-left shadow-[0_16px_40px_rgba(0,0,0,0.22)] backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-white/40 hover:bg-white/15 hover:shadow-[0_24px_50px_rgba(0,0,0,0.28)] sm:p-4"
              >
                {/* Top Accent */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent} opacity-90`}
                />

                {/* Icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 transition group-hover:scale-110 group-hover:bg-pc-green">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>

                {/* Card Title */}
                <h2 className="mt-3 text-base font-extrabold leading-snug text-white">
                  {card.title}
                </h2>

                {/* Description */}
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {card.desc}
                </p>

                {/* Continue Button */}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-white/60 transition group-hover:text-white">
                    Continue
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition group-hover:bg-pc-green">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Contact */}
        <p
          className="pestcure-reveal mt-4 text-center text-xs text-white/70 sm:text-sm"
          style={{ animationDelay: '3.2s' }}
        >
          Need help now?{' '}
          <a
            href="tel:+918510095200"
            className="inline-block font-semibold text-white underline decoration-pc-green underline-offset-4 transition hover:text-pc-green"
          >
            Call +91 85100 95200
          </a>
        </p>
      </div>
    </div>
  )
}
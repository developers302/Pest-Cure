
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
    title: 'Discover Pest Cure®',
    desc: 'The Purpose, People & Stories, that define Pest Cure',
    accent: 'from-[#0B6B3A] to-pc-green',
  },
  {
    to: '/services',
    icon: Search,
    title: 'Services @ Pest Cure®',
    desc: 'A closer look at Pest Cure services, crafted for safer spaces',
    accent: 'from-[#06361D] to-[#0B6B3A]',
  },
  {
    to: '/products',
    icon: LayoutGrid,
    title: 'Products @ Pest Cure®',
    desc: 'DIY Pest control products',
    accent: 'from-[#0B6B3A] to-[#2B8F43]',
  },
  {
    to: '/contact',
    icon: Phone,
    title: 'Talk to our Experts',
    desc: 'Specific Problem - Smart Solutions',
    accent: 'from-pc-green to-[#0B6B3A]',
  },
]

const trust = [
  { label: '26 Years of Experience', icon: CheckCircle2 },
  { label: 'Certified & Insured', icon: Shield },
  { label: 'PAN India Presence', icon: Sparkles },
  { label: 'Child & Pet Friendly Solutions', icon: Bug },
]

export default function GatewayPage() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-[#F3F1EC] px-4 py-5 font-sans sm:px-6 sm:py-7 lg:px-8">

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

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/gatewayimage2.jpg"
          alt=""
          className="h-full w-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-7xl flex-col items-stretch text-white">

        {/* Logo */}
        <div className="mb-5 flex w-full flex-col items-center sm:mb-6">
          <Link
            to="/"
            className="pestcure-logo-intro rounded-2xl bg-white/95 p-3 shadow-[0_14px_36px_rgba(0,0,0,0.28)] ring-1 ring-white/40 sm:p-4"
            aria-label="Pest Cure® gateway"
          >
            <img
              src="/home/pestcure-logo-new.png"
              alt="Pest Cure®"
              className="h-20 w-auto object-contain sm:h-24 lg:h-28"
            />
          </Link>
        </div>

        {/* Main Heading */}
        <h1 className="pestcure-reveal pestcure-reveal-2 w-full text-center text-xl font-extrabold capitalize leading-tight tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[28px] lg:text-[34px] xl:text-[42px]">
  What Brings You Here Today?
</h1>

        {/* Cards */}
        <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon

            return (
              <Link
                key={card.to}
                to={card.to}
                style={{
                  animationDelay: `${2.45 + index * 0.16}s`,
                }}
                className="pestcure-reveal group block min-w-0 [perspective:1000px]"
              >
                <div className="relative h-[205px] w-full min-w-0 transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] sm:h-[215px]">

                  {/* Front */}
                  <div className="absolute inset-0 flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#FBF5DF]/95 via-[#E7F4EA]/95 to-[#CBE8D5]/95 p-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.22)] backdrop-blur-md [backface-visibility:hidden] sm:p-5">

                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent} opacity-90`}
                    />

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F1EC] text-[#1A1A1A] ring-1 ring-black/10">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>

                    <h2 className="mt-3 break-words text-[15px] font-extrabold leading-snug text-[#1A1A1A] lg:text-[14.5px] xl:text-[16px]">
                      {card.title}
                    </h2>

                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#444444] sm:text-sm">
                      {card.desc}
                    </p>

                    <span className="mt-3 inline-flex w-fit rounded-full bg-[#1A1A1A] px-4 py-1.5 text-xs font-bold text-white">
                      Select
                    </span>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#0B6B3A] bg-gradient-to-br from-[#0B6B3A] via-[#08552E] to-[#06361D] p-4 text-left text-white shadow-[0_20px_42px_rgba(11,107,58,0.4)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5">

                    <div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>

                      <h2 className="mt-3 break-words text-[15px] font-extrabold leading-snug text-white lg:text-[14.5px] xl:text-[16px]">
                        {card.title}
                      </h2>

                      <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                        {card.desc}
                      </p>
                    </div>

                    <span className="mt-3 inline-flex w-fit rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#06361D]">
                      Select →
                    </span>
                  </div>

                </div>
              </Link>
            )
          })}
        </div>

        {/* Trust Badges */}
        <div className="pestcure-reveal pestcure-reveal-5 mt-5 flex w-full flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3">
          {trust.map((item) => {
            const Icon = item.icon

            return (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 text-[11px] font-semibold text-[#1A1A1A] shadow-sm sm:px-4 sm:text-xs"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#1A1A1A]"
                  strokeWidth={2.25}
                />
                {item.label}
              </span>
            )
          })}
        </div>

        {/* Contact */}
        <p
          className="pestcure-reveal mt-5 inline-flex self-center items-center gap-1 rounded-full bg-white/85 px-4 py-1.5 text-center text-xs font-medium text-[#1A1A1A] shadow-sm backdrop-blur-sm sm:text-sm"
          style={{ animationDelay: '3.2s' }}
        >
          Need Help?{' '}
          <a
            href={`tel:${phones[0].replace(/\s|-/g, '')}`}
            className="inline-block font-semibold text-[#1A1A1A]  underline-offset-4 transition hover:text-black/70"
          >
            Call Now {phones[0]}
          </a>
        </p>

      </div>
    </div>
  )
}

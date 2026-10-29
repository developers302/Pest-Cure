import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import ContactCTA from '../components/ContactCTA'
import { getWhyChooseBySlug, whyChoose } from '../data/content'

const icons = {
  award: Award,
  badge: BadgeCheck,
  shield: ShieldCheck,
  clock: Clock,
}

export default function WhyChoosePage() {
  const { slug } = useParams()
  const item = getWhyChooseBySlug(slug)

  if (!item) return <Navigate to="/home#services" replace />

  const Icon = icons[item.icon] || Award
  const others = whyChoose.filter((w) => w.slug !== item.slug)

  return (
    <>
      <section className="relative overflow-hidden bg-pc-forest-deep text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <svg
            className="absolute -right-16 -top-20 h-[400px] w-[400px] opacity-20"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="250" stroke="#00AD3A" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="180" stroke="#00AD3A" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="pc-eyebrow">Why Choose Pestcure</p>
          <div className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white p-3 shadow-lg sm:h-28 sm:w-28">
            {item.logo ? (
              <img
                src={item.logo}
                alt={item.label}
                className="h-full w-full object-contain"
              />
            ) : (
              <Icon className="h-8 w-8 text-pc-green" strokeWidth={1.75} />
            )}
          </div>
          <h1 className="pc-heading-light mt-5">{item.title}</h1>
          <p className="mx-auto mt-4 max-w-3xl text-pretty text-white/85">
            {item.intro}
          </p>
        </div>
      </section>

      <section className="bg-pc-mint-alt py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-xl font-extrabold text-pc-forest-text sm:text-2xl">
              What this means for you
            </h2>
            <ul className="mt-6 space-y-4">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] text-pc-body">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
              >
                Talk to our team <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/home#services"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-pc-forest-text transition hover:border-pc-green/40"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to services
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <p className="pc-eyebrow text-center">More reasons to choose us</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {others.map((other) => {
                const OtherIcon = icons[other.icon] || Award
                return (
                  <Link
                    key={other.slug}
                    to={`/why-choose/${other.slug}`}
                    className="group flex flex-col items-center rounded-2xl border border-black/5 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-pc-green/40 hover:shadow-md"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-black/5 bg-white p-2 transition group-hover:scale-105">
                      {other.logo ? (
                        <img
                          src={other.logo}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <OtherIcon className="h-5 w-5 text-pc-green" strokeWidth={1.75} />
                      )}
                    </div>
                    <p className="mt-3 text-[11px] font-semibold uppercase leading-tight tracking-wide text-pc-forest-text">
                      {other.label}
                    </p>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

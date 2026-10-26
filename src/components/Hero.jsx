import { useState } from 'react'
import { ChevronDown, Shield } from 'lucide-react'
import { dummy, services } from '../data/content'

export default function Hero() {
  const [contact, setContact] = useState('')

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={dummy.hero}
          alt="Pest Cure technician at work"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pc-forest-deep/20 via-pc-forest/25 to-pc-forest-deep/40" />
      </div>

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col items-center justify-center px-4 pb-40 pt-20 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-pc-green/55 px-4 py-1.5 text-sm font-medium text-white shadow-sm backdrop-blur-sm">
          <Shield className="h-4 w-4 fill-white text-white" />
          <span>60k+ happy customers · Since 2001</span>
        </div>

        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          <span className="text-pc-green">Protecting Homes &amp;</span>
          <br />
          <span className="text-pc-green">Businesses</span>{' '}
          <span className="text-white">From Pests</span>
        </h1>

        <p className="mt-5 text-base text-white/90 sm:text-lg">
          Safe, eco-friendly pest control, Pan India.
        </p>

        <div className="absolute bottom-8 left-4 right-4 mx-auto w-full max-w-5xl sm:left-6 sm:right-6 lg:left-8 lg:right-8">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row sm:items-center sm:rounded-full sm:gap-0 sm:p-1.5"
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full flex-1 rounded-full bg-[#F4F6F4] px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted sm:bg-transparent"
            />
            <div className="hidden h-8 w-px bg-black/10 sm:block" />
            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              value={contact}
              onChange={(e) =>
                setContact(e.target.value.replace(/\D/g, '').slice(0, 10))
              }
              placeholder="Contact Number"
              className="w-full flex-1 rounded-full bg-[#F4F6F4] px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted sm:bg-transparent"
            />
            <div className="hidden h-8 w-px bg-black/10 sm:block" />
            <div className="relative w-full flex-1">
              <select
                defaultValue=""
                className="w-full cursor-pointer appearance-none rounded-full bg-[#F4F6F4] px-5 py-3 pr-10 text-sm text-pc-forest-text outline-none sm:bg-transparent"
              >
                <option value="" disabled>
                  Select service
                </option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted"
                aria-hidden
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-pc-green px-8 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
            >
              Submit
            </button>
          </form>
          <p className="mt-3 text-center text-xs text-white/85 sm:text-sm">
            Tell us what you need. Our team will help you find the right
            solution.
          </p>
        </div>
      </div>
    </section>
  )
}

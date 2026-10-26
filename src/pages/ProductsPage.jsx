import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bell, Package, Sparkles } from 'lucide-react'

export default function ProductsPage() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <section className="relative min-h-[75vh] overflow-hidden bg-pc-mint-alt">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-pc-green/10 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-pc-forest-deep/10 blur-3xl" />
        <svg
          className="absolute right-0 top-0 h-[420px] w-[420px] opacity-[0.12]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="260" stroke="#00AD3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="190" stroke="#0B6B3A" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="120" stroke="#06361D" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pc-green/25 bg-white px-4 py-1.5 text-sm font-semibold text-pc-green shadow-sm">
          <Sparkles className="h-4 w-4" />
          Products
        </div>

        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-pc-forest-deep text-pc-green shadow-lg shadow-pc-forest-deep/20">
          <Package className="h-9 w-9" strokeWidth={1.75} />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.28em] text-pc-green">
          Coming Soon
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl lg:text-5xl">
          Something useful is on the way
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-pc-muted sm:text-lg">
          We&apos;re preparing our products catalogue — clear options for homes
          and businesses, with the same care you trust from Pestcure.
        </p>

        <div className="mt-10 w-full max-w-md">
          {done ? (
            <div className="rounded-2xl border border-pc-green/20 bg-white px-6 py-5 text-sm font-medium text-pc-forest-text shadow-sm">
              Thanks — we&apos;ll notify you when products go live.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!email.trim()) return
                setDone(true)
              }}
              className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-2 shadow-md sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2 px-3">
                <Bell className="h-4 w-4 shrink-0 text-pc-green" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for launch updates"
                  required
                  className="w-full border-0 bg-transparent py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-pc-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark sm:rounded-full"
              >
                Notify me
              </button>
            </form>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-pc-forest-deep px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-mid"
          >
            Explore services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-pc-forest-deep/15 bg-white px-6 py-3 text-sm font-semibold text-pc-forest-text transition hover:border-pc-green/40 hover:text-pc-green"
          >
            Contact us
          </Link>
        </div>

        <p className="mt-8 text-xs text-pc-muted">
          Meanwhile, find the right treatment on our Services page.
        </p>
      </div>
    </section>
  )
}

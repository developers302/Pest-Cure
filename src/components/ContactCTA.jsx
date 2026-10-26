import { Mail, MapPin, Phone } from 'lucide-react'
import { address, email, phones } from '../data/content'

export default function ContactCTA() {
  return (
    <section id="contact" className="bg-[#06361D]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Let&apos;s Make Room For Peace Of Mind
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            A Pest-Free Space Starts With A Conversation.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Tell us about your home or business. Our team will guide you to a
            solution that fits.
          </p>
          <a
            href={`tel:${phones[0].replace(/\s/g, '')}`}
            className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-pc-green transition hover:bg-pc-mint"
          >
            Call now
          </a>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
          <div className="space-y-7">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                  Call Our Team
                </p>
                <p className="mt-1 font-semibold text-white">{phones[0]}</p>
                <p className="font-semibold text-white">{phones[1]}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                  Email Us
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-1 block font-semibold text-white hover:underline"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                  Delhi Corporate Office
                </p>
                <p className="mt-1 max-w-sm text-sm font-medium leading-relaxed text-white">
                  {address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { CalendarCheck2, Clock, Handshake, ShieldCheck } from 'lucide-react'
import { coteItems } from '../data/content'

const icons = [CalendarCheck2, Clock, Handshake, ShieldCheck]

export default function Cote() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F9F5] via-white to-[#F4F9F5]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="text-center">
          <h2 className="pc-heading">
            The Principles That Shape Every Service We Deliver.
          </h2>
          <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-transparent" />
        </div>

        <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {coteItems.map((item, idx) => {
            const Icon = icons[idx] || ShieldCheck
            return (
              <article
                key={item.letter}
                className="group relative flex flex-col rounded-3xl border border-[#0B6B3A]/15 bg-white px-6 pb-7 pt-12 text-center shadow-[0_12px_30px_rgba(6,54,29,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(6,54,29,0.14)]"
              >
                {/* Floating green circular icon badge */}
                <div className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#2B8F43] to-[#06361D] text-white shadow-md transition duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" strokeWidth={1.9} />
                </div>

                <h3 className="text-xl font-extrabold text-[#06361D]">
                  {item.title}
                </h3>
                <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9CC6B]" />

                <p className="mt-4 flex-1 text-left text-sm leading-relaxed text-[#3B4A40]">
                  {item.desc}
                </p>

                {/* Curved bottom-right green corner accent */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute bottom-0 right-0 h-10 w-24 rounded-br-3xl rounded-tl-[48px] bg-gradient-to-tl from-[#2B8F43] to-[#6BBF59]/80 opacity-90"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

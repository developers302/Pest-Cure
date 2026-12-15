import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, ClipboardCheck, ShieldCheck, Users } from 'lucide-react'
import { dummy, features } from '../data/content'

const icons = {
  leaf: ShieldCheck,
  shield: ShieldCheck,
  users: Users,
  clipboard: ClipboardCheck,
}

export default function About() {
  return (
    <section id="about" className="bg-pc-mint-alt">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="pc-eyebrow inline-block text-base sm:text-lg">
              About Us
              <span className="mt-1 block h-0.5 w-full bg-pc-green" />
            </p>
            <h2 className="mt-4 max-w-[732px] text-[42px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[46px]">
              Protecting Homes &amp; Businesses Since 2001
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-pc-body sm:text-[17px]">
              <p>
                Established in 2001, PestCure® is a trusted name in professional
                pest management, delivering safe, eco-friendly, and effective
                solutions across Delhi NCR, with a pan-India presence.
              </p>
              <p>
                We understand that every space has unique pest management
                requirements. That&apos;s why we provide tailored solutions backed
                by a trained team, strong customer service expertise, and
                dedicated research and development.
              </p>
              <p>
                Our approach combines knowledge, innovation, and responsible pest
                management practices to create cleaner, healthier, and
                pest-protected environments.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                'Services Built Around Your Needs',
                'Technical Expertise & Precision',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full bg-pc-mint-soft px-4 py-2 text-sm font-medium text-pc-forest-text"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pc-green text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </span>
              ))}
            </div>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
            >
              Explore More
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[1.75rem]">
              <img
                src={dummy.aboutTeam}
                alt="PestCure® team"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 max-w-sm rounded-2xl bg-white p-4 shadow-lg sm:left-6 sm:bottom-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-bold text-pc-green">Trusted since 2001</p>
                  <p className="mt-0.5 text-sm text-pc-muted">
                    Delhi NCR roots. PAN INDIA Care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-pc-forest-text/10 pt-8 sm:grid-cols-3">
          {features.map((item) => {
            const Icon = icons[item.icon]
            return (
              <div key={item.title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-pc-green shadow-sm">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-bold text-pc-forest-text">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-pc-muted">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

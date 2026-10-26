import { useState } from 'react'
import {
  Briefcase,
  Handshake,
  Home,
  Mail,
  Phone,
} from 'lucide-react'
import { dummy, email, phones, services } from '../data/content'

const enquiryTypes = [
  {
    id: 'service',
    label: 'Service enquiry',
    icon: Home,
    title: 'Tell us what you need.',
    button: 'Send service enquiry',
  },
  {
    id: 'job',
    label: 'Job application',
    icon: Briefcase,
    title: 'Tell us about yourself.',
    button: 'Send job application',
  },
  {
    id: 'business',
    label: 'Business enquiry',
    icon: Handshake,
    title: 'Tell us about your idea.',
    button: 'Send business enquiry',
  },
]

const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-pc-forest-text outline-none transition placeholder:text-pc-muted focus:border-pc-green'

function Label({ children, required }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
      {children}
      {required ? <span className="text-red-500"> *</span> : null}
    </label>
  )
}

export default function ContactPage() {
  const [type, setType] = useState('service')
  const active = enquiryTypes.find((t) => t.id === type)

  return (
    <section className="bg-[#F2F8F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Page header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-pc-green">
            We&apos;re Here To Help
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Let&apos;s start a conversation.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-pc-muted">
            Need pest control, looking to join our team, or have a business
            idea? Choose an enquiry type below and tell us how we can help.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-12">
          {/* Left column */}
          <div>
            <h2 className="text-xl font-bold text-pc-green sm:text-2xl">
              A little help starts here.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pc-muted">
              Use the form, or get in touch directly — our team is happy to
              guide you.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <Phone className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-medium text-pc-muted">
                    Call our team
                  </p>
                  <p className="mt-0.5 font-bold text-pc-forest-text">
                    {phones[0]}
                  </p>
                  <p className="font-bold text-pc-forest-text">{phones[1]}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <Mail className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-medium text-pc-muted">Email us</p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-0.5 block font-bold text-pc-forest-text hover:text-pc-green"
                  >
                    {email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl">
              <img
                src={dummy.aboutTeam}
                alt="Pest Cure team"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="mt-5 text-base font-bold text-pc-green">
              Real people. Thoughtful care.
            </p>
            <p className="mt-1 text-sm leading-relaxed text-pc-muted">
              Protecting homes &amp; businesses since 2001. Delhi NCR, with a
              Pan India presence.
            </p>
          </div>

          {/* Right form card */}
          <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {enquiryTypes.map((item) => {
                const Icon = item.icon
                const isActive = type === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setType(item.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-pc-green text-white'
                        : 'bg-[#F3F4F3] text-pc-forest-text hover:bg-pc-mint'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-2">
              <h3 className="text-xl font-extrabold text-pc-forest-text sm:text-2xl">
                {active.title}
              </h3>
              <p className="text-xs text-pc-muted">
                <span className="text-red-500">*</span> Required fields
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-4"
            >
              <div>
                <Label required>Full name</Label>
                <input
                  type="text"
                  placeholder="Your full name"
                  required
                  className={fieldClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label required>Email address</Label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <Label required>Phone number</Label>
                  <input
                    type="tel"
                    placeholder="+91"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              {type === 'service' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Service needed</Label>
                    <select
                      defaultValue=""
                      required
                      className={`${fieldClass} text-pc-muted`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="City / area"
                      required
                      className={fieldClass}
                    />
                  </div>
                </div>
              ) : null}

              {type === 'job' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Role interested in</Label>
                    <input
                      type="text"
                      placeholder="e.g. Field technician"
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="Preferred city"
                      required
                      className={fieldClass}
                    />
                  </div>
                </div>
              ) : null}

              {type === 'business' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Company name</Label>
                    <input
                      type="text"
                      placeholder="Your company"
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="City / region"
                      required
                      className={fieldClass}
                    />
                  </div>
                </div>
              ) : null}

              <div>
                <Label required>Message</Label>
                <textarea
                  rows={5}
                  placeholder={
                    type === 'service'
                      ? 'Tell us about your space or pest concern'
                      : type === 'job'
                        ? 'Share a short intro and experience'
                        : 'Share your partnership or business idea'
                  }
                  required
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <label className="flex items-start gap-3 text-sm leading-relaxed text-pc-muted">
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 rounded border-black/20 text-pc-green accent-pc-green"
                />
                <span>
                  I agree to Pestcure using my details to contact me about this
                  enquiry. Please do not include sensitive personal information.
                </span>
              </label>

              <button
                type="submit"
                className="mt-2 rounded-full bg-pc-green px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
              >
                {active.button}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import {
  Briefcase,
  Handshake,
  Home,
  Mail,
  Phone,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { dummy, email, phones } from '../data/content'
import { allSubServices } from '../data/subServices'

const services = allSubServices.map((item) => item.title)
import { api } from '../lib/api'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../lib/validation'

const enquiryTypes = [
  {
    id: 'service',
    label: 'Service Enquiry',
    icon: Home,
    title: 'Tell Us What You Need.',
    button: 'Send Service Enquiry',
  },
  {
    id: 'job',
    label: 'Job Application',
    icon: Briefcase,
    title: 'Tell Us About Yourself.',
    button: 'Send Job Application',
  },
  {
    id: 'business',
    label: 'Business Enquiry',
    icon: Handshake,
    title: 'Tell Us About Your Idea.',
    button: 'Send Business Enquiry',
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

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  role: '',
  company: '',
  location: '',
  message: '',
  agree: false,
}

export default function ContactPage() {
  const [type, setType] = useState('service')
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState('')
  const active = enquiryTypes.find((t) => t.id === type)

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!isValidName(form.name)) nextErrors.name = 'Enter a valid name'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email'
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter 10-digit phone'
    if (!form.message.trim()) nextErrors.message = 'Message is required'
    if (!form.agree) nextErrors.agree = 'Please agree to continue'
    if (type === 'service' && !form.service) nextErrors.service = 'Select a service'
    if (type === 'service' && !form.location.trim())
      nextErrors.location = 'Location is required'
    if (type === 'job' && !form.role.trim()) nextErrors.role = 'Role is required'
    if (type === 'job' && !form.location.trim())
      nextErrors.location = 'Location is required'
    if (type === 'business' && !form.company.trim())
      nextErrors.company = 'Company is required'
    if (type === 'business' && !form.location.trim())
      nextErrors.location = 'Location is required'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setBusy(true)
    setSuccess('')
    try {
      await api('/submissions', {
        method: 'POST',
        body: JSON.stringify({
          type: `contact-${type}`,
          source: 'Contact page',
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone,
          message: form.message.trim(),
          meta: {
            service: form.service,
            role: form.role,
            company: form.company,
            location: form.location,
          },
        }),
      })
      setForm(emptyForm)
      setSuccess('Thank you! We will get back to you soon.')
    } catch (err) {
      setErrors({ form: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="bg-[#F2F8F2]">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <p className="pc-eyebrow">We&apos;re Here To Help</p>
            <h1 className="pc-heading text-3xl sm:text-4xl">
              Let&apos;s Start A Conversation.
            </h1>
            <p className="pc-sub max-w-none text-sm sm:text-base lg:whitespace-nowrap">
              Need pest control, looking to join our team, or have a business idea?
              Choose an enquiry type below and tell us how we can help.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-12">
          <ScrollReveal direction="left">
          <div>
            <h2 className="text-xl font-bold text-pc-green sm:text-2xl">
              A Little Help Starts Here.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pc-muted">
              Use the form, or get in touch directly — our team is happy to guide
              you.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <Phone className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-medium text-pc-muted">Call Our Team</p>
                  <p className="mt-0.5 font-bold text-pc-forest-text">{phones[0]}</p>
                  <p className="font-bold text-pc-forest-text">{phones[1]}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <Mail className="h-5 w-5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-medium text-pc-muted">Email Us</p>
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
                alt="Pestcure Team"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="mt-5 text-base font-bold text-pc-green">
              Real People. Thoughtful Care.
            </p>
            <p className="mt-1 text-sm leading-relaxed text-pc-muted">
              Protecting Homes &amp; Businesses Since 2001. Delhi NCR, With A Pan
              India Presence.
            </p>
          </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={80}>
          <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {enquiryTypes.map((item) => {
                const Icon = item.icon
                const isActive = type === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setType(item.id)
                      setSuccess('')
                      setErrors({})
                    }}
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
                <span className="text-red-500">*</span> Required Fields
              </p>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <Label required>Full Name</Label>
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={form.name}
                  onChange={(e) =>
                    setField('name', e.target.value.replace(/[^A-Za-z\s.'-]/g, ''))
                  }
                  className={fieldClass}
                />
                {errors.name ? (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label required>Email Address</Label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    className={fieldClass}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  ) : null}
                </div>
                <div>
                  <Label required>Phone Number</Label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit number"
                    value={form.phone}
                    onChange={(e) => setField('phone', digitsOnly(e.target.value, 10))}
                    className={fieldClass}
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  ) : null}
                </div>
              </div>

              {type === 'service' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Service Needed</Label>
                    <select
                      value={form.service}
                      onChange={(e) => setField('service', e.target.value)}
                      className={`${fieldClass} text-pc-muted`}
                    >
                      <option value="" disabled>
                        Select A Service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service ? (
                      <p className="mt-1 text-xs text-red-600">{errors.service}</p>
                    ) : null}
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="City / Area"
                      value={form.location}
                      onChange={(e) => setField('location', e.target.value)}
                      className={fieldClass}
                    />
                    {errors.location ? (
                      <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {type === 'job' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Role Interested In</Label>
                    <input
                      type="text"
                      placeholder="E.g. Field Technician"
                      value={form.role}
                      onChange={(e) => setField('role', e.target.value)}
                      className={fieldClass}
                    />
                    {errors.role ? (
                      <p className="mt-1 text-xs text-red-600">{errors.role}</p>
                    ) : null}
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="Preferred City"
                      value={form.location}
                      onChange={(e) => setField('location', e.target.value)}
                      className={fieldClass}
                    />
                    {errors.location ? (
                      <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {type === 'business' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label required>Company Name</Label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      value={form.company}
                      onChange={(e) => setField('company', e.target.value)}
                      className={fieldClass}
                    />
                    {errors.company ? (
                      <p className="mt-1 text-xs text-red-600">{errors.company}</p>
                    ) : null}
                  </div>
                  <div>
                    <Label required>Location</Label>
                    <input
                      type="text"
                      placeholder="City / Region"
                      value={form.location}
                      onChange={(e) => setField('location', e.target.value)}
                      className={fieldClass}
                    />
                    {errors.location ? (
                      <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div>
                <Label required>Message</Label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  placeholder={
                    type === 'service'
                      ? 'Tell Us About Your Space Or Pest Concern'
                      : type === 'job'
                        ? 'Share A Short Intro And Experience'
                        : 'Share Your Partnership Or Business Idea'
                  }
                  className={`${fieldClass} resize-none`}
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                ) : null}
              </div>

              <label className="flex items-start gap-3 text-sm leading-relaxed text-pc-muted">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setField('agree', e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-black/20 text-pc-green accent-pc-green"
                />
                <span>
                  I Agree To Pestcure Using My Details To Contact Me About This
                  Enquiry. Please Do Not Include Sensitive Personal Information.
                </span>
              </label>
              {errors.agree ? (
                <p className="text-xs text-red-600">{errors.agree}</p>
              ) : null}
              {errors.form ? (
                <p className="text-sm text-red-600">{errors.form}</p>
              ) : null}
              {success ? (
                <p className="rounded-xl bg-pc-mint px-3 py-2 text-sm font-semibold text-pc-forest-text">
                  {success}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className="mt-2 rounded-full bg-pc-green px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark disabled:opacity-60"
              >
                {busy ? 'Sending…' : active.button}
              </button>
            </form>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

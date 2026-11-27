import { useState } from 'react'
import {
  Briefcase,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  Upload,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { saveEnquiry } from '../lib/enquiry'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../lib/validation'

const lifeCards = [
  {
    icon: Users,
    title: 'A Team That Backs You',
    desc: 'Work with trained specialists who share knowledge, celebrate wins and grow together.',
  },
  {
    icon: ShieldCheck,
    title: 'Purpose-Led Work',
    desc: 'Every visit protects a home, workplace or institution that people depend on.',
  },
  {
    icon: HeartHandshake,
    title: 'Respect & Fairness',
    desc: 'Clear roles, fair pay practices and a culture that values integrity over shortcuts.',
  },
  {
    icon: Sparkles,
    title: 'Room To Grow',
    desc: 'From field expertise to leadership paths — we invest in people who take ownership.',
  },
]

const empty = {
  name: '',
  email: '',
  phone: '',
  role: '',
  location: '',
  message: '',
  resumeName: '',
  resumeData: '',
}

const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-pc-forest-text outline-none transition placeholder:text-pc-muted focus:border-pc-green'

export default function CareersPage() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState('')

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const onResume = (file) => {
    if (!file) {
      setField('resumeName', '')
      setField('resumeData', '')
      return
    }
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    if (!allowed.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) {
      setErrors((e) => ({ ...e, resume: 'Upload a PDF or Word resume' }))
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((e) => ({ ...e, resume: 'Resume must be under 2 MB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({
        ...f,
        resumeName: file.name,
        resumeData: String(reader.result || ''),
      }))
      setErrors((e) => ({ ...e, resume: '' }))
    }
    reader.readAsDataURL(file)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!isValidName(form.name)) next.name = 'Enter a valid name'
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email'
    if (!isValidPhone(form.phone)) next.phone = 'Enter a 10-digit phone number'
    if (!form.role.trim()) next.role = 'Tell us the role you want'
    if (!form.message.trim()) next.message = 'Share a short note about yourself'
    if (!form.resumeData) next.resume = 'Please attach your resume'
    setErrors(next)
    if (Object.keys(next).length) return

    setBusy(true)
    setSuccess('')
    try {
      await saveEnquiry({
        type: 'career',
        source: 'Careers page',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        message: form.message.trim(),
        meta: {
          role: form.role.trim(),
          location: form.location.trim(),
          resumeName: form.resumeName,
          resumeData: form.resumeData,
        },
      })
      setForm(empty)
      setSuccess('Application received. Our team will review and get back to you.')
    } catch (err) {
      setErrors({ form: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <section className="relative overflow-hidden bg-pc-forest-deep text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,162,39,0.28),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(201,162,39,0.18),transparent_40%)]" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="pc-eyebrow-light inline-flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Careers At Pestcure
          </p>
          <h1 className="mt-4 text-balance text-[32px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
            Build A Career That Protects What Matters.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Join a team that has served homes, businesses and institutions across
            India since 2001 — with care, skill and integrity.
          </p>
        </div>
      </section>

      <section className="bg-pc-mint">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <ScrollReveal>
            <p className="pc-eyebrow">Why Pestcure</p>
            <h2 className="pc-heading max-w-4xl text-balance">
              More Than A Job. A Shared Standard Of Care.
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-relaxed text-pc-body">
              <p>
                Pestcure is built by people who take pride in clean, safe spaces.
                From technicians and survey specialists to operations and customer
                care, every role connects to real impact on the ground.
              </p>
              <p>
                We look for people who are reliable, curious and service-first —
                whether you are starting out or bringing years of field experience.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="pc-eyebrow">Life At Pestcure</p>
          <h2 className="pc-heading max-w-4xl text-balance">
            What Working With Us Feels Like.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lifeCards.map((card, index) => {
              const Icon = card.icon
              return (
                <ScrollReveal key={card.title} delay={index * 50}>
                  <article className="h-full rounded-2xl border border-black/5 bg-pc-mint p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-pc-green shadow-sm">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-pc-forest-text">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pc-muted">
                      {card.desc}
                    </p>
                  </article>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-pc-sage">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="pc-eyebrow">Apply Now</p>
          <h2 className="pc-heading text-balance">
            Tell Us About Yourself.
          </h2>
          <p className="mt-3 text-sm text-pc-muted sm:text-base">
            Share your details and resume. Applications are emailed to{' '}
            hrhead@pest-cure.com, copied to admin, and saved in the admin panel.
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-8 space-y-4 rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-8"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                <span className="font-semibold text-pc-forest-text">
                  Full name <span className="text-red-500">*</span>
                </span>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setField(
                      'name',
                      e.target.value.replace(/[^A-Za-z\s.'-]/g, ''),
                    )
                  }
                  className={`${fieldClass} mt-1.5`}
                  placeholder="Your name"
                />
                {errors.name ? (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                ) : null}
              </label>

              <label className="text-sm">
                <span className="font-semibold text-pc-forest-text">
                  Email <span className="text-red-500">*</span>
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  className={`${fieldClass} mt-1.5`}
                  placeholder="you@email.com"
                />
                {errors.email ? (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                ) : null}
              </label>

              <label className="text-sm">
                <span className="font-semibold text-pc-forest-text">
                  Phone <span className="text-red-500">*</span>
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) => setField('phone', digitsOnly(e.target.value, 10))}
                  className={`${fieldClass} mt-1.5`}
                  placeholder="10-digit number"
                />
                {errors.phone ? (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                ) : null}
              </label>

              <label className="text-sm">
                <span className="font-semibold text-pc-forest-text">
                  Role / Position <span className="text-red-500">*</span>
                </span>
                <input
                  value={form.role}
                  onChange={(e) => setField('role', e.target.value)}
                  className={`${fieldClass} mt-1.5`}
                  placeholder="Technician, Sales, Operations…"
                />
                {errors.role ? (
                  <p className="mt-1 text-xs text-red-600">{errors.role}</p>
                ) : null}
              </label>
            </div>

            <label className="block text-sm">
              <span className="font-semibold text-pc-forest-text">
                Preferred location
              </span>
              <input
                value={form.location}
                onChange={(e) => setField('location', e.target.value)}
                className={`${fieldClass} mt-1.5`}
                placeholder="Delhi NCR, Jaipur, Mumbai…"
              />
            </label>

            <label className="block text-sm">
              <span className="font-semibold text-pc-forest-text">
                About you <span className="text-red-500">*</span>
              </span>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setField('message', e.target.value)}
                className={`${fieldClass} mt-1.5 resize-none`}
                placeholder="Experience, strengths and why you want to join Pestcure"
              />
              {errors.message ? (
                <p className="mt-1 text-xs text-red-600">{errors.message}</p>
              ) : null}
            </label>

            <div className="text-sm">
              <span className="font-semibold text-pc-forest-text">
                Resume <span className="text-red-500">*</span>
              </span>
              <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 bg-pc-mint px-4 py-8 text-center transition hover:border-pc-green">
                <Upload className="h-6 w-6 text-pc-green" />
                <span className="mt-2 text-sm font-semibold text-pc-forest-text">
                  {form.resumeName || 'Upload PDF or Word (max 2 MB)'}
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(e) => onResume(e.target.files?.[0])}
                />
              </label>
              {errors.resume ? (
                <p className="mt-1 text-xs text-red-600">{errors.resume}</p>
              ) : null}
            </div>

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
              className="w-full rounded-full bg-pc-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark disabled:opacity-60 sm:w-auto"
            >
              {busy ? 'Submitting…' : 'Submit Application'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

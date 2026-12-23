import { useState } from 'react'
import { saveEnquiry } from '../../lib/enquiry'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../../lib/validation'

const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-pc-forest-text outline-none transition placeholder:text-pc-muted focus:border-pc-green'

export default function ServiceEnquiryForm({ detail, serviceTitle }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!isValidName(form.name)) next.name = 'Enter a valid name'
    if (!isValidPhone(form.phone)) next.phone = 'Enter 10-digit phone'
    if (form.email.trim() && !isValidEmail(form.email)) {
      next.email = 'Enter a valid email'
    }
    setErrors(next)
    if (Object.keys(next).length) return

    setBusy(true)
    setSuccess('')
    try {
      await saveEnquiry({
        type: 'service-enquiry',
        source: serviceTitle,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        message: form.message.trim() || `Enquiry about ${serviceTitle}`,
        meta: { service: serviceTitle },
      })
      setForm({ name: '', email: '', phone: '', message: '' })
      setSuccess('Enquiry sent. We will contact you soon.')
    } catch (err) {
      setErrors({ form: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
      <h3 className="text-xl font-extrabold text-pc-forest-text">
        {detail.formTitle}
      </h3>
      <p className="mt-1 text-sm text-pc-muted">
        Enquire about <span className="font-semibold">{serviceTitle}</span>
      </p>
      <p className="mt-2 text-xs text-pc-muted">
        <span className="text-red-500">*</span> Name and phone are required
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                name: e.target.value.replace(/[^A-Za-z\s.'-]/g, ''),
              }))
            }
            placeholder="Your name"
            className={fieldClass}
          />
          {errors.name ? (
            <p className="mt-1 text-xs font-normal text-red-600">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            Email <span className="text-pc-muted font-normal">(optional)</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@email.com"
            className={fieldClass}
          />
          {errors.email ? (
            <p className="mt-1 text-xs font-normal text-red-600">{errors.email}</p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={(e) =>
              setForm((f) => ({ ...f, phone: digitsOnly(e.target.value, 10) }))
            }
            placeholder="10-digit number"
            className={fieldClass}
          />
          {errors.phone ? (
            <p className="mt-1 text-xs font-normal text-red-600">{errors.phone}</p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            {detail.formMessageLabel}{' '}
            <span className="text-pc-muted font-normal">(optional)</span>
          </label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder={detail.formMessagePlaceholder}
            className={`${fieldClass} resize-none`}
          />
        </div>
        {errors.form ? (
          <p className="text-sm font-normal text-red-600">{errors.form}</p>
        ) : null}
        {success ? (
          <p className="rounded-xl bg-pc-mint px-3 py-2 text-sm font-semibold text-pc-forest-text">
            {success}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-pc-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark disabled:opacity-60"
        >
          {busy ? 'Sending…' : detail.formButton}
        </button>
      </form>
    </div>
  )
}

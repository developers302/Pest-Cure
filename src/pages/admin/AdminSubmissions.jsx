import { useEffect, useMemo, useState } from 'react'
import { api } from '../../lib/api'

const types = [
  { value: '', label: 'All types' },
  { value: 'contact-service', label: 'Contact · Service' },
  { value: 'contact-job', label: 'Contact · Job' },
  { value: 'contact-business', label: 'Contact · Business' },
  { value: 'hero', label: 'Home hero' },
  { value: 'service-enquiry', label: 'Service enquiry' },
  { value: 'newsletter', label: 'Newsletter' },
  { value: 'career', label: 'Careers' },
]

const PIN_KEY = 'pc_submission_token'

export default function AdminSubmissions() {
  const [items, setItems] = useState([])
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [pin, setPin] = useState('')
  const [token, setToken] = useState(() => sessionStorage.getItem(PIN_KEY) || '')
  const [busy, setBusy] = useState(false)

  const locked = (path, options = {}) =>
    api(path, {
      ...options,
      headers: {
        ...(options.headers || {}),
        'X-Submission-Token': token,
      },
    })

  const load = () => {
    const params = new URLSearchParams()
    if (type) params.set('type', type)
    if (status) params.set('status', status)
    if (q.trim()) params.set('q', q.trim())
    return locked(`/submissions?${params}`).then((d) => setItems(d.submissions || []))
  }

  useEffect(() => {
    if (!token) return
    load().catch((e) => {
      if (/pin/i.test(e.message)) {
        sessionStorage.removeItem(PIN_KEY)
        setToken('')
      }
      setError(e.message)
    })
  }, [type, status, token])

  const filteredHint = useMemo(() => `${items.length} submission(s)`, [items])

  const unlock = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const data = await api('/submissions/unlock', {
        method: 'POST',
        body: JSON.stringify({ pin }),
      })
      sessionStorage.setItem(PIN_KEY, data.token)
      setToken(data.token)
      setPin('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (!token) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
          Protected
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-pc-forest-text">
          Form Submissions
        </h1>
        <p className="mt-2 text-sm text-pc-muted">
          Enter the PIN assigned to your admin ID. Admins without a PIN cannot
          open enquiry data.
        </p>
        <form onSubmit={unlock} className="mt-6 space-y-3">
          <input
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="4–6 digit PIN"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus:border-pc-green"
          />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={busy || pin.length < 4}
            className="w-full rounded-full bg-pc-green py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? 'Checking…' : 'Open submissions'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-pc-forest-text">
            Form Submissions
          </h1>
          <p className="mt-1 text-sm text-pc-muted">{filteredHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          >
            {types.map((t) => (
              <option key={t.value || 'all'} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          >
            <option value="">All status</option>
            {['new', 'read', 'replied', 'archived'].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search…"
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => load()}
            className="rounded-full bg-pc-green px-4 py-2 text-sm font-semibold text-white"
          >
            Search
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="space-y-3">
        {items.map((s) => (
          <article
            key={s._id}
            className="rounded-2xl border border-black/5 bg-white p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-pc-forest-text">
                  {s.name || '—'}{' '}
                  <span className="text-xs font-semibold uppercase text-pc-green">
                    {s.type}
                  </span>
                </p>
                <p className="text-sm text-pc-muted">
                  {[s.email, s.phone, s.source].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-2 text-sm text-pc-body whitespace-pre-wrap">
                  {s.message}
                </p>
                {s.meta?.role ? (
                  <p className="mt-2 text-sm text-pc-body">
                    Role: {s.meta.role}
                    {s.meta.location ? ` · Location: ${s.meta.location}` : ''}
                  </p>
                ) : null}
                {s.meta?.resumeData ? (
                  <a
                    href={s.meta.resumeData}
                    download={s.meta.resumeName || 'resume.pdf'}
                    className="mt-2 inline-flex text-sm font-semibold text-pc-green hover:underline"
                  >
                    Download resume
                    {s.meta.resumeName ? ` (${s.meta.resumeName})` : ''}
                  </a>
                ) : null}
                <p className="mt-2 text-xs text-pc-muted">
                  {new Date(s.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <select
                  value={s.status}
                  onChange={async (e) => {
                    await locked(`/submissions/${s._id}`, {
                      method: 'PATCH',
                      body: JSON.stringify({ status: e.target.value }),
                    })
                    await load()
                  }}
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                >
                  {['new', 'read', 'replied', 'archived'].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={async () => {
                    if (!confirm('Delete submission?')) return
                    await locked(`/submissions/${s._id}`, { method: 'DELETE' })
                    await load()
                  }}
                  className="text-sm font-semibold text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
        {!items.length ? (
          <p className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center text-pc-muted">
            No submissions yet.
          </p>
        ) : null}
      </div>
    </div>
  )
}

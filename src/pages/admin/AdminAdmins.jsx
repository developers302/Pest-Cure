import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function AdminAdmins() {
  const [admins, setAdmins] = useState([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    submissionPin: '',
  })
  const [pinDrafts, setPinDrafts] = useState({})
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const load = () => api('/auth/admins').then((d) => setAdmins(d.admins || []))
  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  const create = async (e) => {
    e.preventDefault()
    setError('')
    setOk('')
    try {
      await api('/auth/admins', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setForm({ name: '', email: '', password: '', phone: '', submissionPin: '' })
      setOk('Admin created')
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-pc-forest-text">
        Create Admin
      </h1>
      <p className="text-sm text-pc-muted">
        Create another admin ID so someone else can manage the panel.
      </p>

      <form
        onSubmit={create}
        className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2"
      >
        <p className="text-sm text-pc-muted sm:col-span-2">
          Submissions PIN is optional. Leave it empty and this admin cannot open
          form submissions. Use 4–6 digits if they should.
        </p>
        {['name', 'email', 'phone', 'password', 'submissionPin'].map((key) => (
          <label key={key} className="text-sm">
            <span className="font-semibold">
              {key === 'submissionPin' ? 'Submissions PIN' : key[0].toUpperCase() + key.slice(1)}
            </span>
            <input
              type={
                key === 'password' || key === 'submissionPin'
                  ? 'password'
                  : key === 'email'
                    ? 'email'
                    : 'text'
              }
              inputMode={key === 'submissionPin' ? 'numeric' : undefined}
              maxLength={key === 'submissionPin' ? 6 : undefined}
              required={key !== 'phone' && key !== 'submissionPin'}
              placeholder={
                key === 'submissionPin' ? 'Optional 4–6 digit PIN' : undefined
              }
              value={form[key]}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  [key]:
                    key === 'submissionPin'
                      ? e.target.value.replace(/\D/g, '').slice(0, 6)
                      : e.target.value,
                }))
              }
              className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
            />
          </label>
        ))}
        {error ? (
          <p className="text-sm text-red-600 sm:col-span-2">{error}</p>
        ) : null}
        {ok ? (
          <p className="text-sm text-pc-green sm:col-span-2">{ok}</p>
        ) : null}
        <button
          type="submit"
          className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white sm:col-span-2 sm:w-fit"
        >
          Create admin
        </button>
      </form>

      <div className="rounded-2xl border border-black/5 bg-white p-5">
        <p className="font-bold text-pc-forest-text">Existing admins</p>
        <ul className="mt-3 space-y-2 text-sm">
          {admins.map((a) => (
            <li
              key={a.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/5 px-3 py-2"
            >
              <span>
                {a.name} · {a.email}
                <span className="ml-2 text-xs font-semibold text-pc-green">
                  {a.hasSubmissionPin ? 'PIN set' : 'No submissions access'}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="New PIN"
                  value={pinDrafts[a.id] || ''}
                  onChange={(e) =>
                    setPinDrafts((d) => ({
                      ...d,
                      [a.id]: e.target.value.replace(/\D/g, '').slice(0, 6),
                    }))
                  }
                  className="w-28 rounded-lg border border-black/10 px-2 py-1.5 text-sm"
                />
                <button
                  type="button"
                  onClick={async () => {
                    setError('')
                    setOk('')
                    try {
                      await api(`/auth/admins/${a.id}/submission-pin`, {
                        method: 'PATCH',
                        body: JSON.stringify({
                          submissionPin: pinDrafts[a.id] || '',
                        }),
                      })
                      setPinDrafts((d) => ({ ...d, [a.id]: '' }))
                      setOk(
                        pinDrafts[a.id]
                          ? `PIN updated for ${a.email}`
                          : `PIN removed for ${a.email}`,
                      )
                      await load()
                    } catch (err) {
                      setError(err.message)
                    }
                  }}
                  className="rounded-full bg-pc-forest-deep px-3 py-1.5 text-xs font-bold text-white"
                >
                  {pinDrafts[a.id] ? 'Save PIN' : 'Remove PIN'}
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

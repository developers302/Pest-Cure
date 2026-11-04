import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function AdminAdmins() {
  const [admins, setAdmins] = useState([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  })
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
      setForm({ name: '', email: '', password: '', phone: '' })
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
        {['name', 'email', 'phone', 'password'].map((key) => (
          <label key={key} className="text-sm capitalize">
            <span className="font-semibold">{key}</span>
            <input
              type={key === 'password' ? 'password' : key === 'email' ? 'email' : 'text'}
              required={key !== 'phone'}
              value={form[key]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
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
            <li key={a.id}>
              {a.name} · {a.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

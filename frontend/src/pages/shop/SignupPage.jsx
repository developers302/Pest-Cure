
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../../lib/validation'

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/products'

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!isValidName(form.name)) {
      setError('Enter a valid name (letters only)')
      return
    }

    if (!isValidEmail(form.email)) {
      setError('Enter a valid email address')
      return
    }

    if (!isValidPhone(form.phone)) {
      setError('Enter a 10-digit phone number')
      return
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setBusy(true)
    setError('')

    try {
      await signup(form)
      navigate(next)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const updateField = (field, value) => {
    let nextVal = value

    if (field === 'phone') nextVal = digitsOnly(value, 10)
    if (field === 'name') {
      nextVal = value.replace(/[^A-Za-z\s.'-]/g, '')
    }

    setForm((prev) => ({
      ...prev,
      [field]: nextVal,
    }))
  }

  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-gradient-to-br from-[#eef8f1] via-white to-[#e7f5ec]">

      {/* Background Decorations */}
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#1d7a46]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#8bcf9f]/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center px-4 py-6 sm:py-8">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/70 bg-white/70 shadow-[0_25px_80px_rgba(22,70,40,0.12)] backdrop-blur-xl md:grid-cols-2">

          {/* Signup Form */}
          <div className="order-2 p-5 sm:p-7 md:order-1 md:p-8 lg:p-9">

            <div className="mb-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f6ed] text-[#1d7a46]">
                <Sparkles size={20} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#173b27] sm:text-3xl">
                Create Account
              </h1>

              <p className="mt-1.5 text-sm text-gray-500">
                Join PestCure® and start shopping with ease.
              </p>
            </div>

            <form onSubmit={onSubmit}>

              {/* Name */}
              <label className="block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Full Name
                </span>

                <div className="relative mt-1.5">
                  <User
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />
                </div>
              </label>

              {/* Email */}
              <label className="mt-3 block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Email Address
                </span>

                <div className="relative mt-1.5">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />
                </div>
              </label>

              {/* Phone */}
              <label className="mt-3 block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Phone Number
                </span>

                <div className="relative mt-1.5">
                  <Phone
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit phone number"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />
                </div>
              </label>

              {/* Password */}
              <label className="mt-3 block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Password
                </span>

                <div className="relative mt-1.5">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-11 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#1d7a46] focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>

              {/* Error */}
              {error && (
                <div className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={busy}
                className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#176b3d] to-[#2d9258] py-3 text-sm font-bold text-white shadow-lg shadow-[#1d7a46]/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? 'Creating account...' : 'Create Account'}

                {!busy && (
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="mt-4 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link
                  to={`/login?next=${encodeURIComponent(next)}`}
                  className="font-bold text-[#1d7a46] hover:underline"
                >
                  Login
                </Link>
              </p>

            </form>
          </div>

          {/* Right Side */}
          <div className="relative order-1 hidden overflow-hidden bg-gradient-to-br from-[#125c35] via-[#1d7a46] to-[#2f9259] p-8 text-white md:order-2 md:flex md:flex-col md:justify-between lg:p-10">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="relative z-10">
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                <Sparkles size={23} />
              </div>

              <h2 className="max-w-sm text-3xl font-extrabold leading-tight lg:text-4xl">
                Shop smarter with
                <span className="block text-[#b9edc7]">
                  PestCure®
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
                Create your account and get easy access to products,
                shopping cart, orders and more.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur">
                <p className="text-lg font-bold">Easy</p>
                <p className="mt-1 text-xs text-white/65">
                  Simple shopping
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5 backdrop-blur">
                <p className="text-lg font-bold">Secure</p>
                <p className="mt-1 text-xs text-white/65">
                  Protected account
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

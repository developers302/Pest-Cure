
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { isValidEmail } from '../../lib/validation'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/products'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Enter a valid email address')
      return
    }
    if (!password) {
      setError('Enter your password')
      return
    }
    setBusy(true)
    setError('')

    try {
      const user = await login(email, password)
      navigate(
        user.role === 'admin' && next === '/products'
          ? '/admin'
          : next
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-gradient-to-br from-[#eef8f1] via-white to-[#e7f5ec]">

      {/* Background Decorations */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#1d7a46]/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#8bcf9f]/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center px-4 py-12">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/70 bg-white/70 shadow-[0_25px_80px_rgba(22,70,40,0.12)] backdrop-blur-xl md:grid-cols-2">

          {/* Left Side */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#125c35] via-[#1d7a46] to-[#2f9259] p-10 text-white md:flex md:flex-col md:justify-between">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="relative z-10">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <ShieldCheck size={25} />
              </div>

              <h2 className="max-w-sm text-4xl font-extrabold leading-tight">
                Welcome back to
                <span className="block text-[#b9edc7]">
                  PestCure® Shop
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-6 text-white/75">
                Login to manage your cart, check your orders and continue
                shopping with Pestcure.
              </p>
            </div>

            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-medium">
                Safe. Simple. Reliable.
              </p>
              <p className="mt-1 text-xs text-white/65">
                Your account and shopping experience in one place.
              </p>
            </div>
          </div>

          {/* Login Form */}
          <div className="p-6 sm:p-10 md:p-12">

            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f6ed] text-[#1d7a46]">
                <Lock size={22} />
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#173b27]">
                Welcome Back
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Sign in to continue to your account.
              </p>
            </div>

            <form onSubmit={onSubmit}>

              {/* Email */}
              <label className="block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Email Address
                </span>

                <div className="relative mt-2">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />
                </div>
              </label>

              {/* Password */}
              <label className="mt-5 block text-sm">
                <span className="font-semibold text-[#173b27]">
                  Password
                </span>

                <div className="relative mt-2">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-[#1d7a46] focus:bg-white focus:ring-4 focus:ring-[#1d7a46]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#1d7a46] focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </label>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#176b3d] to-[#2d9258] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1d7a46]/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? 'Signing in...' : 'Login'}

                {!busy && (
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="mt-6 text-center text-sm text-gray-500">
                New here?{' '}
                <Link
                  to={`/signup?next=${encodeURIComponent(next)}`}
                  className="font-bold text-[#1d7a46] hover:underline"
                >
                  Create an account
                </Link>
              </p>

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { api } from '../../lib/api'
import { email, phones } from '../../data/content'
import { notifyOrderEmail } from '../../lib/enquiry'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
  isValidPincode,
} from '../../lib/validation'

export default function CheckoutPage() {
  const { user, setUser } = useAuth()
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: (user?.phone || '').replace(/\D/g, '').slice(-10),
    addressLine1: '',
    addressLine2: '',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '',
    email: user?.email || '',
    password: '',
  })
  const [quote, setQuote] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [placed, setPlaced] = useState(null)

  const total = useMemo(
    () => subtotal + (quote?.ok ? quote.charge : 0),
    [subtotal, quote],
  )

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        fullName: f.fullName || user.name || '',
        phone: f.phone || String(user.phone || '').replace(/\D/g, '').slice(-10),
      }))
    }
  }, [user])

  // Auto-quote when pincode is complete
  useEffect(() => {
    const pin = form.pincode
    if (!isValidPincode(pin)) {
      setQuote(null)
      return
    }
    let alive = true
    const t = setTimeout(async () => {
      try {
        const data = await api('/orders/delivery-quote', {
          method: 'POST',
          body: JSON.stringify({ pincode: pin, subtotal }),
        })
        if (!alive) return
        setQuote(data)
        if (!data.ok) setError(data.message || 'Delivery not available')
        else setError('')
      } catch (err) {
        if (!alive) return
        setQuote(null)
        setError(err.message)
      }
    }, 400)
    return () => {
      alive = false
      clearTimeout(t)
    }
  }, [form.pincode, subtotal])

  if (!items.length) return <Navigate to="/products" replace />

  const onChange = (e) => {
    const { name, value } = e.target
    let next = value
    if (name === 'phone') next = digitsOnly(value, 10)
    if (name === 'pincode') next = digitsOnly(value, 6)
    if (name === 'fullName') next = value.replace(/[^A-Za-z\s.'-]/g, '')
    setForm((f) => ({ ...f, [name]: next }))
    setFieldErrors((fe) => ({ ...fe, [name]: '' }))
  }

  const placeOrder = async () => {
    const errs = {}
    if (!isValidName(form.fullName)) errs.fullName = 'Enter a valid name'
    if (!isValidPhone(form.phone)) errs.phone = 'Enter 10-digit phone'
    if (!form.addressLine1.trim()) errs.addressLine1 = 'Address is required'
    if (!isValidPincode(form.pincode)) errs.pincode = 'Enter 6-digit pincode'
    if (!user) {
      if (!isValidEmail(form.email)) errs.email = 'Enter a valid email'
      if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    }
    setFieldErrors(errs)
    if (Object.keys(errs).length) {
      setError('Please fix the highlighted fields')
      return
    }
    if (!quote?.ok) {
      setError('Enter a valid serviceable pincode for delivery')
      return
    }
    setBusy(true)
    setError('')
    try {
      const data = await api('/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
          shippingAddress: form,
          pincode: form.pincode,
          lat: quote.lat,
          lng: quote.lng,
          paymentMethod: 'online',
          account: user
            ? undefined
            : {
                email: form.email.trim(),
                password: form.password,
                name: form.fullName,
                phone: form.phone,
              },
        }),
      })
      if (data.token) {
        localStorage.setItem('pc_token', data.token)
        setUser(data.user)
      }
      await notifyOrderEmail({
        name: form.fullName || user?.name || 'Customer',
        email: form.email || user?.email || '',
        phone: form.phone || user?.phone || '',
        source: 'Checkout / Order',
        message: `New order ${data.order._id} · Total ₹${data.order.total}`,
        meta: {
          orderId: data.order._id,
          total: data.order.total,
          pincode: form.pincode,
          city: form.city,
          address: form.addressLine1,
        },
      })
      clearCart()
      setPlaced({
        id: data.order._id,
        email: form.email || user?.email || '',
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-[#EAF3EC] to-[#F7F9F7]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-pc-forest-text">Checkout</h1>
        <p className="mt-2 text-sm text-pc-muted">
          Enter your details to place the order. Delivery is calculated from your pincode.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-lg font-extrabold text-pc-forest-text">
              Delivery details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ['fullName', 'Full name', 'text', true],
                ['phone', 'Phone', 'tel', true],
                ...(!user
                  ? [
                      ['email', 'Email', 'email', true],
                      ['password', 'Password', 'text', true],
                    ]
                  : []),
                ['addressLine1', 'Address line 1', 'text', true],
                ['addressLine2', 'Address line 2 (optional)', 'text', false],
                ['city', 'City', 'text', true],
                ['state', 'State', 'text', true],
                ['pincode', 'Pincode', 'tel', true],
              ].map(([name, label, type, full]) => (
                <label
                  key={name}
                  className={`block text-sm ${
                    name === 'addressLine1' || name === 'addressLine2'
                      ? 'sm:col-span-2'
                      : ''
                  }`}
                >
                  <span className="font-semibold text-pc-forest-text">
                    {label}
                    {full ? ' *' : ''}
                  </span>
                  <input
                    name={name}
                    type={type}
                    inputMode={
                      name === 'phone' || name === 'pincode' ? 'numeric' : undefined
                    }
                    maxLength={
                      name === 'phone' ? 10 : name === 'pincode' ? 6 : undefined
                    }
                    value={form[name]}
                    onChange={onChange}
                    className={`mt-1.5 w-full rounded-xl border px-3 py-2.5 outline-none focus:border-pc-green ${
                      fieldErrors[name]
                        ? 'border-red-400 bg-red-50'
                        : 'border-black/10'
                    }`}
                  />
                  {fieldErrors[name] ? (
                    <span className="mt-1 block text-xs text-red-600">
                      {fieldErrors[name]}
                    </span>
                  ) : null}
                </label>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-lg font-extrabold text-pc-forest-text">
              Order summary
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {items.map((i) => (
                <li key={i.productId} className="flex justify-between gap-3">
                  <span className="text-pc-body">
                    {i.name} × {i.quantity}
                  </span>
                  <span className="font-semibold">₹{i.price * i.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 border-t border-black/5 pt-4 text-sm">
              <p className="flex justify-between">
                <span className="text-pc-muted">Subtotal</span>
                <span className="font-semibold">₹{subtotal}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-pc-muted">Delivery</span>
                <span className="font-semibold">
                  {quote?.ok
                    ? `₹${quote.charge}`
                    : form.pincode.length === 6
                      ? 'Not available'
                      : 'Enter pincode'}
                </span>
              </p>
              <p className="flex justify-between pt-2 text-lg font-extrabold text-pc-green">
                <span>Total</span>
                <span>₹{quote?.ok ? total : subtotal}</span>
              </p>
            </div>

            {form.pincode.length === 6 && quote && !quote.ok ? (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-pc-forest-text">
                <p className="font-semibold">
                  {quote.message ||
                    'Delivery is not available for this pincode.'}
                </p>
                <p className="mt-2 text-pc-muted">
                  For this location, contact us to place a custom order:
                </p>
                <p className="mt-2 font-semibold">
                  <a
                    href={`tel:${phones[0].replace(/\s|-/g, '')}`}
                    className="text-pc-green hover:underline"
                  >
                    {phones[0]}
                  </a>
                </p>
                <p className="mt-1 font-semibold">
                  <a
                    href={`mailto:${email}`}
                    className="text-pc-green hover:underline"
                  >
                    {email}
                  </a>
                </p>
              </div>
            ) : null}

            {error ? (
              <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            ) : null}

            <button
              type="button"
              disabled={busy || !quote?.ok}
              onClick={placeOrder}
              className="mt-6 w-full rounded-full bg-pc-green py-3.5 text-sm font-semibold text-white hover:bg-pc-green-dark disabled:opacity-50"
            >
              {busy ? 'Placing order…' : 'Place order & pay'}
            </button>
            <Link
              to="/cart"
              className="mt-3 block text-center text-sm font-semibold text-pc-green"
            >
              Back to cart
            </Link>
          </div>
        </div>
      </div>

      {placed ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-xl">
            <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
              Order placed
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-pc-forest-text">
              Your order is confirmed
            </h2>
            <p className="mt-3 text-sm text-pc-muted">
              {placed.email
                ? `Sign in later with ${placed.email} and the password you just entered to see this order in My Account.`
                : 'You can see this order in My Account.'}
            </p>
            <button
              type="button"
              onClick={() => navigate(`/pay/${placed.id}`)}
              className="mt-6 w-full rounded-full bg-pc-green py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
            >
              Continue to payment
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

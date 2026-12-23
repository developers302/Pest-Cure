import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export default function PaymentPage() {
  const { orderId } = useParams()
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!user) return
    api(`/orders/${orderId}`)
      .then((data) => {
        setOrder(data.order)
        if (data.order.paymentStatus === 'paid') setDone(true)
      })
      .catch((err) => setError(err.message))
  }, [orderId, user])

  if (!loading && !user) return <Navigate to="/login" replace />

  const payWithRazorpay = async () => {
    setBusy(true)
    setError('')
    try {
      const ready = await loadRazorpayScript()
      if (!ready) {
        throw new Error('Could not load Razorpay Checkout. Check your network.')
      }

      const session = await api(`/orders/${orderId}/create-razorpay-order`, {
        method: 'POST',
        body: JSON.stringify({}),
      })

      if (session.message === 'Already paid' && session.order) {
        setOrder(session.order)
        setDone(true)
        return
      }

      const key =
        session.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID || ''
      if (!key) {
        throw new Error(
          'Razorpay key missing. Set RAZORPAY_KEY_ID on backend (and optionally VITE_RAZORPAY_KEY_ID).',
        )
      }

      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key,
          amount: session.amount,
          currency: session.currency || 'INR',
          name: 'Pest Cure®',
          description: `Order ${String(orderId).slice(-8)}`,
          order_id: session.razorpayOrderId,
          prefill: {
            name: session.customer?.name || user?.name || '',
            email: session.customer?.email || user?.email || '',
            contact: session.customer?.contact || user?.phone || '',
          },
          theme: { color: '#0B6B3A' },
          handler: async (response) => {
            try {
              const verified = await api(`/orders/${orderId}/verify-payment`, {
                method: 'POST',
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              })
              setOrder(verified.order)
              setDone(true)
              resolve(verified)
            } catch (err) {
              reject(err)
            }
          },
          modal: {
            ondismiss: () => {
              reject(new Error('Payment cancelled'))
            },
          },
        })

        rzp.on('payment.failed', (resp) => {
          reject(
            new Error(
              resp?.error?.description ||
                resp?.error?.reason ||
                'Payment failed',
            ),
          )
        })

        rzp.open()
      })
    } catch (err) {
      // Fallback: local test mode when Razorpay is not configured
      if (
        String(err.message || '').includes('Razorpay is not configured') ||
        String(err.message || '').includes('503')
      ) {
        try {
          const data = await api(`/orders/${orderId}/pay`, {
            method: 'POST',
            body: JSON.stringify({}),
          })
          setOrder(data.order)
          setDone(true)
          setError('')
          return
        } catch (fallbackErr) {
          setError(fallbackErr.message || err.message)
          return
        }
      }
      if (err.message !== 'Payment cancelled') {
        setError(err.message || 'Payment failed')
      } else {
        setError('Payment was cancelled. You can try again.')
      }
    } finally {
      setBusy(false)
    }
  }

  if (!order && !error) {
    return <p className="px-4 py-16 text-center text-pc-muted">Loading payment…</p>
  }

  return (
    <div className="bg-[#F7F9F7] min-h-[60vh]">
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pc-mint text-pc-green">
            {done ? (
              <CheckCircle2 className="h-6 w-6" />
            ) : (
              <CreditCard className="h-6 w-6" />
            )}
          </div>
          <h1 className="text-2xl font-extrabold capitalize text-pc-forest-text">
            {done ? 'Payment Successful' : 'Secure Payment'}
          </h1>
          <p className="mt-2 text-sm text-pc-muted">
            Pay securely with Razorpay (UPI, cards, netbanking, wallets).
          </p>

          {order ? (
            <div className="mt-6 space-y-2 rounded-2xl bg-pc-mint/60 p-4 text-sm">
              <p className="flex justify-between">
                <span>Order</span>
                <span className="font-mono text-xs">{order._id.slice(-8)}</span>
              </p>
              <p className="flex justify-between">
                <span>Delivery</span>
                <span>₹{order.deliveryCharge}</span>
              </p>
              <p className="flex justify-between text-lg font-extrabold text-pc-green">
                <span>Amount</span>
                <span>₹{order.total}</span>
              </p>
              {done && order.paymentRef ? (
                <p className="text-xs text-pc-muted">Ref: {order.paymentRef}</p>
              ) : null}
            </div>
          ) : null}

          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

          {!done ? (
            <button
              type="button"
              disabled={busy}
              onClick={payWithRazorpay}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-pc-green py-3 text-sm font-semibold text-white hover:bg-pc-green-dark disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {busy ? 'Opening Razorpay…' : `Pay ₹${order?.total || ''}`}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/account')}
              className="mt-6 w-full rounded-full bg-pc-forest-deep py-3 text-sm font-semibold text-white"
            >
              View my orders
            </button>
          )}

          <Link
            to="/products"
            className="mt-4 block text-center text-sm text-pc-green"
          >
            Back to products
          </Link>
        </div>
      </div>
    </div>
  )
}

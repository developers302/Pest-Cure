import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'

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

  const pay = async () => {
    setBusy(true)
    setError('')
    try {
      const data = await api(`/orders/${orderId}/pay`, {
        method: 'POST',
        body: JSON.stringify({}),
      })
      setOrder(data.order)
      setDone(true)
    } catch (err) {
      setError(err.message)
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
            {done ? <CheckCircle2 className="h-6 w-6" /> : <CreditCard className="h-6 w-6" />}
          </div>
          <h1 className="text-2xl font-extrabold capitalize text-pc-forest-text">
            {done ? 'Payment Successful' : 'Secure Payment'}
          </h1>
          <p className="mt-2 text-sm text-pc-muted">
            PestCure® payment gateway — same brand experience for every order.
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
              onClick={pay}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-pc-green py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
            >
              <ShieldCheck className="h-4 w-4" />
              {busy ? 'Processing…' : `Pay ₹${order?.total || ''}`}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="mt-6 w-full rounded-full bg-pc-forest-deep py-3 text-sm font-semibold text-white"
            >
              Continue shopping
            </button>
          )}

          <Link to="/products" className="mt-4 block text-center text-sm text-pc-green">
            Back to products
          </Link>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart()
  const { user } = useAuth()

  return (
    <div className="bg-[#F7F9F7] min-h-[60vh]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold capitalize text-pc-forest-text">
          Your Cart
        </h1>

        {!items.length ? (
          <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
            <p className="text-pc-muted">Your cart is empty.</p>
            <Link
              to="/products"
              className="mt-4 inline-flex rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 rounded-2xl border border-black/5 bg-white p-4"
                >
                  <img
                    src={item.image || '/home/eco-friendly-pest-control.png'}
                    alt=""
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${item.slug}`}
                      className="font-bold text-pc-forest-text hover:text-pc-green"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-pc-green font-semibold">
                      ₹{item.price}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity - 1)}
                        className="rounded-full border p-1"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.productId, item.quantity + 1)}
                        className="rounded-full border p-1"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-2xl border border-black/5 bg-white p-6">
              <p className="text-sm text-pc-muted">Subtotal</p>
              <p className="mt-1 text-3xl font-extrabold text-pc-green">
                ₹{subtotal}
              </p>
              <p className="mt-3 text-xs text-pc-muted">
                Delivery calculated at checkout from Subhash Nagar, New Delhi.
              </p>
              {user ? (
                <Link
                  to="/checkout"
                  className="mt-6 flex justify-center rounded-full bg-pc-green px-5 py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
                >
                  Proceed to checkout
                </Link>
              ) : (
                <Link
                  to="/login?next=/checkout"
                  className="mt-6 flex justify-center rounded-full bg-pc-green px-5 py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
                >
                  Login to checkout
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

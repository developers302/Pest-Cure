import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ShoppingCart } from 'lucide-react'
import { api } from '../../lib/api'
import { useCart } from '../../context/CartContext'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  useEffect(() => {
    api(`/products/${slug}`)
      .then((data) => setProduct(data.product))
      .catch((err) => setError(err.message))
  }, [slug])

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-red-600">{error}</p>
        <Link to="/products" className="mt-4 inline-block text-pc-green">
          Back to products
        </Link>
      </div>
    )
  }

  if (!product) {
    return <p className="px-4 py-16 text-center text-pc-muted">Loading…</p>
  }

  const onAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="bg-[#F7F9F7] pb-12">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green"
        >
          <ArrowLeft className="h-4 w-4" /> All products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-black/5 bg-white">
            <img
              src={product.image || '/home/eco-friendly-pest-control.png'}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold capitalize text-pc-forest-text sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-pc-body">{product.description}</p>

            <p className="mt-6 text-3xl font-extrabold text-pc-green">
              ₹{product.price}
            </p>

            {product.features?.length ? (
              <ul className="mt-6 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="text-sm text-pc-body">
                    • {f}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) =>
                  setQty(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-20 rounded-full border border-black/10 px-4 py-2.5 text-sm"
              />
              <button
                type="button"
                onClick={onAdd}
                className={`inline-flex min-w-[140px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition duration-300 ${
                  added
                    ? 'scale-105 bg-pc-forest-deep'
                    : 'bg-pc-green hover:bg-pc-green-dark'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" /> Add to cart
                  </>
                )}
              </button>
              <Link
                to="/cart"
                className="rounded-full border border-pc-green px-6 py-2.5 text-sm font-semibold text-pc-green"
              >
                Go to cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

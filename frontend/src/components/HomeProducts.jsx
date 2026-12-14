import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { api } from '../lib/api'
import ScrollReveal from './ScrollReveal'

export default function HomeProducts() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    api('/products')
      .then((data) => setProducts((data.products || []).slice(0, 4)))
      .catch(() => setProducts([]))
  }, [])

  if (!products.length) return null

  return (
    <section className="bg-[#F7F9F7]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="pc-eyebrow">Our Products</p>
            <h2 className="mt-3 text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[48px]">
              Products For Your Space.
            </h2>
            <p className="mt-3 max-w-xl text-pc-muted">
              Professional supplies you can order and get delivered across Delhi NCR.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-pc-green-dark"
          >
            View more
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ScrollReveal key={product._id} delay={index * 70}>
              <article className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                <Link to={`/products/${product.slug}`} className="block aspect-[4/3] bg-pc-mint">
                  <img
                    src={product.image || '/home/eco-friendly-pest-control.png'}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                    {product.category}
                  </p>
                  <Link to={`/products/${product.slug}`}>
                    <h3 className="mt-1 text-lg font-bold text-pc-forest-text">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm text-pc-muted">
                    {product.shortDescription || product.description}
                  </p>
                  <p className="mt-3 text-lg font-extrabold text-pc-green">
                    ₹{product.price}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

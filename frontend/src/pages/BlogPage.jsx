import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BedDouble,
  Bug,
  LayoutGrid,
  Rat,
  ShieldCheck,
} from 'lucide-react'
import BannerHeading from '../components/BannerHeading'
import ScrollReveal from '../components/ScrollReveal'
import { blogCategories } from '../data/blog'
import { api } from '../lib/api'
import { mediaUrl } from '../lib/media'

const iconMap = {
  grid: LayoutGrid,
  bug: Bug,
  rat: Rat,
  bed: BedDouble,
  shield: ShieldCheck,
}

export default function BlogPage() {
  const [active, setActive] = useState('all')
  const [source, setSource] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    api('/blogs')
      .then((d) => setSource(d.blogs || []))
      .catch(() => setSource([]))
      .finally(() => setLoaded(true))
  }, [])

  const posts = useMemo(() => {
    if (active === 'all') return source
    return source.filter((p) => p.category === active)
  }, [active, source])

  const featured = posts.find((p) => p.featured) || posts[0]
  const rest = posts.filter((p) => p.slug !== featured?.slug)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1800&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-pc-forest-deep/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <BannerHeading
            text="What's Really Living Behind Your Walls"
            align="center"
          />

          <p className="mx-auto mt-4 max-w-none whitespace-normal text-[15px] leading-relaxed text-white/85 lg:whitespace-nowrap">
            Field Notes, Prevention Tips And Honest Answers From The Pest Cure® Team — So You Know What&apos;s Going On Before It Grows
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <p className="pc-eyebrow text-center">What We Cover</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {blogCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Bug
              const isActive = active === cat.id

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'border-pc-green bg-pc-green text-white'
                      : 'border-pc-green/30 bg-white text-pc-forest-text hover:border-pc-green hover:bg-pc-mint'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="bg-pc-mint-alt pb-6 sm:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!loaded ? (
            <p className="rounded-2xl bg-white p-8 text-center text-pc-muted">
              Loading articles…
            </p>
          ) : featured ? (
            <ScrollReveal>
              <article className="overflow-hidden rounded-3xl border-2 border-pc-green bg-white shadow-sm">
                <div className="grid lg:grid-cols-2">
                  <div className="min-h-[260px] overflow-hidden lg:min-h-[360px]">
                    <img
                      src={mediaUrl(featured.image)}
                      alt={featured.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-10">
                    <span className="w-fit rounded-full bg-pc-mint-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-pc-green">
                      {featured.categoryLabel}
                    </span>

                    <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-pc-forest-text sm:text-3xl">
                      {featured.title}
                    </h2>

                    <p className="mt-3 leading-relaxed text-pc-muted">
                      {featured.excerpt}
                    </p>

                    <p className="mt-4 text-sm text-pc-muted">
                      {featured.date} · {featured.readTime}
                    </p>

                    <Link
                      to={`/blog/${featured.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pc-green transition hover:text-pc-green-dark"
                    >
                      Read The Full Article <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ) : (
            <p className="rounded-2xl bg-white p-8 text-center text-pc-muted">
              No Articles In This Category Yet.
            </p>
          )}

          {rest.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, index) => (
                <ScrollReveal key={post.slug} delay={(index % 3) * 60}>
                  <article className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:border-pc-green/40 hover:shadow-md">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={mediaUrl(post.image)}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>

                    <div className="p-5">
                      <span className="text-xs font-bold uppercase tracking-wide text-pc-green">
                        {post.categoryLabel}
                      </span>

                      <h3 className="mt-2 text-lg font-bold text-pc-forest-text">
                        {post.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm text-pc-muted">
                        {post.excerpt}
                      </p>

                      <p className="mt-3 text-xs text-pc-muted">
                        {post.date} · {post.readTime}
                      </p>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green"
                      >
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Link2, Share2 } from 'lucide-react'
import BannerHeading from '../components/BannerHeading'
import RichHtml from '../components/RichHtml'
import { phones } from '../data/content'
import { api } from '../lib/api'
import { mediaUrl } from '../lib/media'
import { saveEnquiry } from '../lib/enquiry'
import { isValidEmail } from '../lib/validation'

function toTitleCase(text = '') {
  return text.replace(/\b\w/g, (char) => char.toUpperCase())
}

export default function BlogDetailPage() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [missing, setMissing] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterBusy, setNewsletterBusy] = useState(false)
  const [newsletterMsg, setNewsletterMsg] = useState('')

  useEffect(() => {
    let alive = true
    api(`/blogs/${slug}`)
      .then((d) => {
        if (alive && d.blog) setPost(d.blog)
      })
      .catch(() => {
        if (alive) setMissing(true)
      })
    return () => {
      alive = false
    }
  }, [slug])

  useEffect(() => {
    if (!post) return
    const previous = document.title
    document.title = post.metaTitle || `${post.title} | Pest Cure®`
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    const prevDesc = tag.getAttribute('content')
    tag.setAttribute('content', post.metaDescription || post.excerpt || '')
    return () => {
      document.title = previous
      if (prevDesc) tag.setAttribute('content', prevDesc)
    }
  }, [post])

  if (missing) return <Navigate to="/blog" replace />
  if (!post) {
    return <p className="px-4 py-16 text-center text-pc-muted">Loading…</p>
  }

  return (
    <>
      {/* Article Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={mediaUrl(post.heroImage || post.image)}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-pc-forest-deep/78" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-pc-green backdrop-blur-sm">
            {post.categoryLabel}
          </span>

          <BannerHeading text={post.title} align="center" className="mt-5" />
        </div>
      </section>

      {/* Meta */}
      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-pc-mint-soft text-sm font-bold text-pc-green">
              PC
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-pc-forest-text">
                {post.author}
              </p>
              <p className="text-xs text-pc-muted">
                {post.date} · {post.readTime}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_280px] lg:gap-8 lg:px-8">
          <article className="min-w-0">
            {(post.sections || []).map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="mb-10 scroll-mt-28"
              >
                <h2 className="text-2xl font-extrabold tracking-tight text-pc-forest-text">
                  {toTitleCase(section.heading)}
                </h2>

                {(section.blocks?.length
                  ? section.blocks
                  : [
                      ...(section.paragraphs || []).map((html) => ({
                        type: 'paragraph',
                        html,
                      })),
                      ...(section.bullets?.length
                        ? [{ type: 'bullets', items: section.bullets }]
                        : []),
                      ...(section.pullQuote
                        ? [{ type: 'quote', html: section.pullQuote }]
                        : []),
                    ]
                ).map((block, blockIndex) => {
                  if (block.type === 'image' && block.image) {
                    return (
                      <figure key={`${section.id}-image-${blockIndex}`} className="mt-5">
                        <img
                          src={mediaUrl(block.image)}
                          alt={block.caption || ''}
                          className="w-full rounded-2xl object-cover"
                        />
                        {block.caption ? (
                          <figcaption className="mt-2 text-center text-xs text-pc-muted">
                            {block.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    )
                  }
                  if (block.type === 'bullets') {
                    return (
                      <ul key={`${section.id}-bullets-${blockIndex}`} className="mt-4 space-y-2">
                        {(block.items || []).map((item) => (
                          <li key={item} className="flex gap-3 text-[15px] text-pc-body">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pc-green" />
                            <RichHtml html={item} />
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  if (block.type === 'quote') {
                    return (
                      <blockquote
                        key={`${section.id}-quote-${blockIndex}`}
                        className="mt-6 rounded-2xl bg-pc-forest-deep px-6 py-5 text-base italic leading-relaxed text-white sm:px-8 sm:py-6 sm:text-lg"
                      >
                        <RichHtml html={block.html} className="[&_a]:text-white" />
                      </blockquote>
                    )
                  }
                  return (
                    <RichHtml
                      key={`${section.id}-p-${blockIndex}`}
                      html={block.html}
                      className="mt-4 text-[15px] leading-relaxed text-pc-body"
                    />
                  )
                })}
              </div>
            ))}

            {/* Inspection CTA */}
            <div className="mt-4 rounded-2xl bg-pc-forest-deep p-6 text-white sm:p-8">
              <h3 className="text-xl font-extrabold sm:text-2xl">
                Not Sure How Bad It Actually Is?
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Book a Free Inspection — Our Team Will Assess Your Space And
                Recommend The Right Next Step
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex rounded-full bg-[#E8A317] px-6 py-3 text-sm font-bold text-pc-forest-deep transition hover:bg-[#f0b32e]"
              >
                Book A Free Inspection →
              </Link>
            </div>

            {/* Newsletter */}
            <div className="relative mt-10 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-pc-forest-deep/85" />

              <div className="relative px-6 py-8 text-white sm:px-8 sm:py-10">
                <h3 className="text-xl font-extrabold">
                  Get One Field Note A Month
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Practical Pest Tips From Our Technicians — No Spam
                </p>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault()
                    if (!isValidEmail(newsletterEmail)) {
                      setNewsletterMsg('Enter a valid email')
                      return
                    }
                    setNewsletterBusy(true)
                    setNewsletterMsg('')
                    try {
                      await saveEnquiry({
                        type: 'newsletter',
                        source: 'Blog',
                        name: 'Newsletter subscriber',
                        email: newsletterEmail.trim(),
                        message: 'Newsletter subscription',
                      })
                      setNewsletterEmail('')
                      setNewsletterMsg('Subscribed. We will send the next field note to this email.')
                    } catch (err) {
                      setNewsletterMsg(err.message)
                    } finally {
                      setNewsletterBusy(false)
                    }
                  }}
                  className="mt-5 flex flex-col gap-2 sm:flex-row"
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your Email"
                    className="flex-1 rounded-full border-0 px-5 py-3 text-sm text-pc-forest-text outline-none"
                  />
                  <button
                    type="submit"
                    disabled={newsletterBusy}
                    className="rounded-full bg-pc-green px-6 py-3 text-sm font-bold text-white transition hover:bg-pc-green-dark disabled:opacity-60"
                  >
                    {newsletterBusy ? 'Sending…' : 'Subscribe'}
                  </button>
                </form>
                {newsletterMsg ? (
                  <p className="mt-3 text-sm font-semibold text-white">{newsletterMsg}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#E8A317] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-pc-forest-deep transition hover:bg-[#f0b32e]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-pc-green/20 bg-pc-mint p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
                In This Article
              </p>

              <nav className="mt-4 space-y-3">
                {(post.sections || []).map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex gap-2 text-sm font-medium text-pc-forest-text transition hover:text-pc-green"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pc-green" />
                    {toTitleCase(section.heading)}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-4 rounded-2xl bg-pc-green p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em]">
                Share
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
                  aria-label="Share"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: post.title,
                        url: window.location.href,
                      })
                    } else {
                      navigator.clipboard?.writeText(window.location.href)
                    }
                  }}
                >
                  <Share2 className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
                  aria-label="Copy Link"
                  onClick={() =>
                    navigator.clipboard?.writeText(window.location.href)
                  }
                >
                  <Link2 className="h-4 w-4" />
                </button>
              </div>

              <a
                href={`tel:${phones[0].replace(/\s/g, '')}`}
                className="mt-5 block text-center text-sm font-semibold underline-offset-2 hover:underline"
              >
                Or Call Us Now
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
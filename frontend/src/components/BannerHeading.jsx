/**
 * Banner heading: gold words, last word white.
 * Tries to stay on one line on larger screens.
 */
export default function BannerHeading({
  as: Tag = 'h1',
  text,
  className = '',
  align = 'left',
}) {
  const value = String(text || '').trim()
  const cut = value.lastIndexOf(' ')
  const rest = cut > 0 ? value.slice(0, cut) : ''
  const last = cut > 0 ? value.slice(cut + 1) : value

  return (
    <Tag
      className={`font-extrabold leading-[115%] tracking-[-0.03em] text-[clamp(1.45rem,3.1vw,2.65rem)] md:whitespace-nowrap ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      {rest ? (
        <span className="bg-[image:var(--pc-gold-gradient)] bg-clip-text text-transparent">
          {rest}{' '}
        </span>
      ) : null}
      <span className={rest ? 'text-white' : 'bg-[image:var(--pc-gold-gradient)] bg-clip-text text-transparent'}>
        {last}
      </span>
    </Tag>
  )
}

export function BannerSub({ children, className = '', align = 'left' }) {
  return (
    <p
      className={`mt-3 text-sm leading-relaxed text-white/90 sm:text-base md:whitespace-nowrap ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {children}
    </p>
  )
}

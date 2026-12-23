import { playStoreQr, playStoreUrl } from '../data/content'

export default function PlayStoreBadge({
  className = '',
  compact = false,
  light = false,
  large = false,
  showCopy = true,
  stacked = false,
}) {
  const imgH = large
    ? 'h-14 sm:h-16'
    : compact
      ? 'h-10 sm:h-11'
      : 'h-12 sm:h-14'

  const centered = className.includes('items-center')

  return (
    <a
      href={playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex transition hover:opacity-95 ${
        stacked
          ? `flex-col gap-2 ${centered ? 'items-center' : 'items-start'}`
          : 'items-center gap-3'
      } ${className}`}
      aria-label="Download Pest Cure® app on Google Play"
    >
      {showCopy ? (
        <div className={`min-w-0 ${centered || !stacked ? 'text-center' : 'text-left'}`}>
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
              light ? 'text-white/70' : 'text-pc-muted'
            }`}
          >
            Get the app
          </p>
          <p
            className={`text-sm font-extrabold sm:text-base ${
              light ? 'text-white' : 'text-pc-forest-text'
            }`}
          >
            Download our app
          </p>
        </div>
      ) : null}
      <img
        src={playStoreQr}
        alt="Get it on Google Play"
        className={`mx-auto w-auto object-contain drop-shadow-sm transition group-hover:scale-[1.02] ${imgH} ${
          light ? 'brightness-110' : ''
        }`}
        loading="lazy"
      />
    </a>
  )
}

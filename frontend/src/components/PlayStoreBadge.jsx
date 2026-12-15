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

  return (
    <a
      href={playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex ${
        stacked ? 'flex-col items-start gap-2' : 'items-center gap-3'
      } transition hover:opacity-95 ${className}`}
      aria-label="Download PestCure® app on Google Play"
    >
      {showCopy ? (
        <div className={`min-w-0 ${stacked ? 'text-left' : ''}`}>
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
        className={`w-auto object-contain drop-shadow-sm transition group-hover:scale-[1.02] ${imgH} ${
          light ? 'brightness-110' : ''
        }`}
        loading="lazy"
      />
    </a>
  )
}

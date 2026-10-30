
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { serviceGroups } from '../data/subServices'
import ServiceIcon from './services/ServiceIcons'

function MegaPanel({ onClose, onNavigate }) {
  const go = () => {
    onClose?.()
    onNavigate?.()
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-[0_24px_60px_rgba(6,54,29,0.16)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 bg-pc-mint/50 px-5 py-3.5">
        <div>
          <p className="text-sm font-extrabold text-pc-forest-text">
            Our Services
          </p>
          <p className="text-xs text-pc-muted">
            Choose a category or jump to a treatment
          </p>
        </div>

        <Link
          to="/services"
          onClick={go}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-pc-green px-4 py-2 text-xs font-bold whitespace-nowrap text-white transition hover:bg-pc-green-dark"
        >
          Service Finder
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Services Grid */}
      <div className="grid max-h-[min(60vh,520px)] gap-0 overflow-auto sm:grid-cols-2 lg:grid-cols-3">
        {serviceGroups.map((group) => (
          <div
            key={group.id}
            className="border-b border-black/5 p-4 sm:border-r"
          >
            <div className="mb-2.5 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pc-mint text-pc-green">
                <ServiceIcon
                  name={group.icon}
                  className="h-4 w-4"
                />
              </span>

              <p className="text-sm font-extrabold text-pc-forest-text">
                {group.title}
              </p>
            </div>

            <ul className="space-y-1">
              {group.items.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/services/detail/${item.id}`}
                    onClick={go}
                    className="block rounded-lg px-2 py-1.5 text-[13px] leading-snug text-pc-body transition hover:bg-pc-mint hover:text-pc-green"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ServicesMegaMenu({
  open,
  onOpen,
  onClose,
  onNavigate,
  mobile = false,
  panel = false,
}) {
  // Desktop Mega Panel
  if (panel) {
    return (
      <MegaPanel
        onClose={onClose}
        onNavigate={onNavigate}
      />
    )
  }

  // Mobile Services Menu
  if (mobile) {
    return (
      <div className="rounded-xl border border-black/5 bg-pc-mint/40">
        <div className="flex items-center">
          <Link
            to="/services"
            onClick={onNavigate}
            className="flex-1 px-3 py-2.5 text-base font-bold text-pc-dark"
          >
            Services
          </Link>

          <button
            type="button"
            onClick={() => (open ? onClose() : onOpen())}
            className="px-3 py-2.5 text-pc-dark"
            aria-label="Toggle services menu"
          >
            <ChevronDown
              className={`h-4 w-4 transition ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {open ? (
          <div className="space-y-4 border-t border-black/5 px-3 py-3">
            <Link
              to="/services"
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-pc-green"
            >
              Browse all spaces
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {serviceGroups.map((group) => (
              <div key={group.id}>
                <div className="mb-2 flex items-center gap-2 text-pc-forest-text">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-pc-green">
                    <ServiceIcon
                      name={group.icon}
                      className="h-3.5 w-3.5"
                    />
                  </span>

                  <p className="text-sm font-extrabold">
                    {group.title}
                  </p>
                </div>

                <ul className="space-y-1 pl-9">
                  {group.items.slice(0, 4).map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/services/detail/${item.id}`}
                        onClick={onNavigate}
                        className="block py-1 text-sm text-pc-body transition hover:text-pc-green"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}

                  {group.items.length > 4 ? (
                    <li>
                      <Link
                        to="/services"
                        onClick={onNavigate}
                        className="block py-1 text-xs font-semibold text-pc-green"
                      >
                        +{group.items.length - 4} more
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  // Desktop Services Navigation
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
    >
      <Link
        to="/services"
        onClick={() => {
          onClose?.()
          onNavigate?.()
        }}
        className={`inline-flex items-center gap-1 whitespace-nowrap text-[17px] font-bold transition hover:text-pc-green ${
          open ? 'text-pc-green' : 'text-pc-dark/80'
        }`}
      >
        Services

        <ChevronDown
          className={`h-4 w-4 transition ${
            open ? 'rotate-180' : ''
          }`}
        />
      </Link>
    </div>
  )
}

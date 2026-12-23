
import { useEffect, useRef, useState } from 'react'
import { Phone, X, Headset } from 'lucide-react'
import { phones, whatsapp } from '../data/content'

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const onDoc = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }

    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div
      ref={wrapRef}
      className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
    >
      {open && (
        <>
          {/* Call Button */}
          <a
            href={`tel:${phones[0].replace(/\s/g, '')}`}
            aria-label="Call Pest Cure®"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-pc-forest-deep text-white shadow-lg transition duration-200 hover:scale-110 hover:bg-pc-green-mid"
          >
            <Phone className="h-5 w-5" strokeWidth={2.25} />
          </a>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition duration-200 hover:scale-110 hover:bg-[#1ebe57]"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="currentColor"
              aria-hidden
            >
              <path d="M16.1 3C9.3 3 3.8 8.5 3.8 15.3c0 2.2.6 4.2 1.6 6L3 29l7.9-2.1c1.7.9 3.6 1.4 5.6 1.4 6.8 0 12.3-5.5 12.3-12.3S22.9 3 16.1 3zm0 22.4c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.7 1.2 1.3-4.5-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.6 4.6-10.2 10.2-10.2s10.2 4.6 10.2 10.2-4.3 10.5-9.9 10.5zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.7-1-2.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.7.7 2.4.8 3.3.7.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" />
            </svg>
          </a>
        </>
      )}

      {/* Main Support Button */}
      <div className="relative">
        {!open && (
          <>
            <span className="pointer-events-none absolute inset-0 rounded-full bg-pc-green/35 animate-ping" />

            <span className="pointer-events-none absolute -inset-1 rounded-full border-2 border-pc-green/60 animate-[fabBlink_2s_ease-in-out_infinite]" />
          </>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close contact options' : 'Open contact options'}
          aria-expanded={open}
          className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-lg ring-2 ring-pc-green/30 transition duration-200 hover:scale-105 hover:ring-pc-green"
        >
          {open ? (
            <X
              className="h-6 w-6 text-pc-forest-text"
              strokeWidth={2.25}
            />
          ) : (
            <Headset
              className="h-7 w-7 text-pc-forest-deep"
              strokeWidth={2.2}
            />
          )}
        </button>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes fabBlink {
          0%, 100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.08);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-ping,
          .animate-\\[fabBlink_2s_ease-in-out_infinite\\] {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}

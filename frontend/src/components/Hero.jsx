
import { useState } from 'react'
import { ChevronDown, ArrowDown } from 'lucide-react'
import { dummy } from '../data/content'
import { allSubServices } from '../data/subServices'
import { saveEnquiry } from '../lib/enquiry'
import {
  digitsOnly,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '../lib/validation'

const services = allSubServices.map((item) => item.title)

export default function Hero() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [contact, setContact] = useState('')
  const [service, setService] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const [isError, setIsError] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!isValidName(name)) {
      setIsError(true)
      setMsg('Enter a valid Name')
      return
    }

    if (!isValidPhone(contact)) {
      setIsError(true)
      setMsg('Enter a 10-digit phone number')
      return
    }

    if (email.trim() && !isValidEmail(email)) {
      setIsError(true)
      setMsg('Enter a valid email')
      return
    }

    setBusy(true)
    setMsg('')
    setIsError(false)

    try {
      await saveEnquiry({
        type: 'hero',
        source: 'Home hero',
        name: name.trim(),
        email: email.trim(),
        phone: contact,
        message: service
          ? `Service enquiry: ${service}`
          : 'General enquiry from home form',
        meta: { service: service || '' },
      })

      setName('')
      setEmail('')
      setContact('')
      setService('')
      setIsError(false)
      setMsg('Thank you! We will call you soon.')
    } catch (err) {
      setIsError(true)
      setMsg(err.message)
    } finally {
      setBusy(false)
    }
  }

  // Compact animated query prompt
  const FormPrompt = () => (
    <div className="relative mb-3 flex flex-col items-center justify-center text-center">

      {/* QUERY LABEL */}
      <div className="
        relative overflow-hidden rounded-full
        border border-[#C9A84B]/90
        bg-gradient-to-r from-white/95 via-white/95 to-white/95
        px-4 py-1
        shadow-[0_0_12px_rgba(0,173,58,0.28)]
      ">
       <span className="
  relative z-10 text-sm font-normal
  text-pc-muted
">
  We are just a Click away
</span>

        <span className="
          pointer-events-none absolute inset-0
          animate-pulse bg-gradient-to-r
          from-transparent via-white/15 to-transparent
        " />
      </div>

      {/* STABLE ANIMATED ARROW */}
      <div className="relative mt-2 flex h-9 flex-col items-center justify-start">

        <div className="
          absolute left-1/2 top-1
          h-5 w-5 -translate-x-1/2
          rounded-full bg-[#00AD3A]/50
          blur-lg animate-pulse
        " />

        <div className="
          relative z-10 flex h-7 w-7
          items-center justify-center
          rounded-full border border-white/90
          bg-gradient-to-b from-[#C9A84B] to-white
          shadow-[0_0_10px_rgba(0,173,58,0.55)]
          animate-[arrowFloat_1.4s_ease-in-out_infinite]
        ">
          <ArrowDown
            className="h-4 w-4 text-black"
            strokeWidth={3}
          />
        </div>

        <style>{`
          @keyframes arrowFloat {
            0%, 100% {
              transform: translateY(0);
              opacity: 1;
            }
            50% {
              transform: translateY(4px);
              opacity: 0.65;
            }
          }
        `}</style>
      </div>
    </div>
  )

  const formFields = (compact) => (
    <>
      <div className="relative w-full min-w-0 flex-1">
        {!name ? (
          <span className="pointer-events-none absolute left-5 top-1/2 z-[1] -translate-y-1/2 text-sm text-pc-muted">
            Name
            <span className="relative -top-1.5 ml-0.5 text-[11px] font-bold text-red-500">
              *
            </span>
          </span>
        ) : null}
        <input
          type="text"
          placeholder=""
          value={name}
          onChange={(e) =>
            setName(e.target.value.replace(/[^A-Za-z\s.'-]/g, ''))
          }
          className={`w-full min-w-0 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none ${
            compact
              ? 'border-0 bg-transparent'
              : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
          }`}
          aria-label="Name"
          aria-required="true"
        />
      </div>

      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}
      <div className="relative w-full min-w-0 flex-1">
        {!contact ? (
          <span className="pointer-events-none absolute left-5 top-1/2 z-[1] -translate-y-1/2 text-sm text-pc-muted">
            Contact Number
            <span className="relative -top-1.5 ml-0.5 text-[11px] font-bold text-red-500">
              *
            </span>
          </span>
        ) : null}
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={contact}
          onChange={(e) => setContact(digitsOnly(e.target.value, 10))}
          placeholder=""
          className={`w-full min-w-0 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none ${
            compact
              ? 'border-0 bg-transparent'
              : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
          }`}
          aria-label="Contact Number"
          aria-required="true"
        />
      </div>
      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}
      <input
        type="email"
        placeholder="Email (optional)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`w-full min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted ${
          compact
            ? 'border-0 bg-transparent'
            : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
        }`}
      />

      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}

     

      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}

      <div className="relative w-full min-w-0 flex-1">
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`w-full cursor-pointer appearance-none rounded-full px-5 py-3 pr-10 text-sm text-pc-forest-text outline-none ${
            compact
              ? 'border-0 bg-transparent'
              : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
          }`}
        >
          <option value="">
            Select Service (optional)
          </option>

          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted"
          aria-hidden
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className={`shrink-0 rounded-full bg-pc-green px-8 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark disabled:opacity-60 ${
          compact ? 'w-auto' : 'w-full'
        }`}
      >
        {busy ? '…' : 'Submit'}
      </button>
    </>
  )

  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-pc-forest-deep"
    >
      {/* HERO BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-pc-forest-deep">

        {/* MOBILE BACKGROUND */}
        <img
          src={dummy.hero}
          alt="Pest Cure® technician at work"
          className="absolute inset-0 block h-full w-full object-cover object-center sm:hidden"
        />

        {/* DESKTOP BACKGROUND */}
        <img
          src={dummy.hero}
          alt=""
          aria-hidden="true"
          className="hidden sm:absolute sm:inset-0 sm:block sm:h-full sm:w-full sm:object-cover sm:object-center"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-pc-forest-deep/25 via-pc-forest/20 to-pc-forest-deep/55" />
      </div>

      {/* HERO HEADING */}
      <div
        className="
          relative flex w-full flex-col items-center
          min-h-[80vh]
          px-4 pb-8 pt-3 text-center
          sm:min-h-[88vh] sm:justify-center sm:px-6
          sm:pb-44 sm:pt-5
          lg:px-8
        "
      >
        {/* BADGE */}
        <div
          className="
            mb-5 inline-flex max-w-full flex-wrap items-center
            justify-center gap-2 rounded-full bg-pc-green/55
            px-3 py-1.5 text-center text-sm font-medium
            text-white shadow-sm backdrop-blur-sm
            sm:mb-6 sm:px-4
          "
        />

        {/* HEADING */}
        <h1
          className="
            -mt-2 max-w-6xl text-3xl font-extrabold
            leading-tight tracking-tight
            sm:mt-[-12px] sm:text-6xl sm:leading-tight
            md:text-7xl
            lg:text-7xl lg:leading-[1.1]
          "
        >
          <span className="text-pc-green">
            Protecting Homes &amp;
          </span>

          <br />

          <span className="text-pc-green">
            Businesses
          </span>{' '}

          <span className="text-white">
            From Pests
          </span>
        </h1>

        {/* MOBILE FORM */}
        <div className="mt-8 w-full sm:hidden">
          <FormPrompt />

          <form
            onSubmit={onSubmit}
            className="
              flex w-full flex-col gap-2
              rounded-2xl border-[1.5px]
              border-pc-green-mid bg-white p-3
              shadow-xl focus-within:border-pc-green
            "
          >
            {formFields(false)}
          </form>

          {msg ? (
            <p
              className={`mt-2 text-center text-xs font-normal ${
                isError ? 'text-red-500' : 'font-semibold text-emerald-200'
              }`}
            >
              {msg}
            </p>
          ) : null}

          <p className="
            mt-3 text-center text-base font-semibold
            leading-relaxed text-white drop-shadow
          ">
            Your Pest problems deserves the right solutions, Let our Experts to help you
          </p>
        </div>
      </div>

      {/* DESKTOP FORM */}
      <div
        className="
          pointer-events-none absolute inset-x-0
          bottom-12 z-10 hidden px-6
          sm:block lg:px-8
        "
      >
        <div className="pointer-events-auto mx-auto w-full max-w-5xl">

          <FormPrompt />

          <form
            onSubmit={onSubmit}
            className="
              pc-search-shell flex w-full flex-row
              items-center gap-0 rounded-full
              border-[1.5px] border-pc-green-mid
              bg-white p-1.5 shadow-xl
              focus-within:border-pc-green
              focus-within:shadow-[0_0_0_2px_rgba(201,168,75,0.28)]
            "
          >
            {formFields(true)}
          </form>

          {msg ? (
            <p
              className={`mt-2 text-center text-sm font-normal ${
                isError ? 'text-red-500' : 'font-semibold text-emerald-200'
              }`}
            >
              {msg}
            </p>
          ) : null}

          <p className="
            mt-3 text-center text-lg font-semibold
            leading-relaxed text-white drop-shadow
          ">
Your Pest Problems deserve the Right Solutions. Let our Experts Help You          </p>
        </div>
      </div>
    </section>
  )
}

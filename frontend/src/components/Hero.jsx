
import { useState } from 'react'
import { ChevronDown, Shield } from 'lucide-react'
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

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!isValidName(name)) {
      setMsg('Enter a valid name')
      return
    }

    if (!isValidEmail(email)) {
      setMsg('Enter a valid email')
      return
    }

    if (!isValidPhone(contact)) {
      setMsg('Enter a 10-digit phone number')
      return
    }

    if (!service) {
      setMsg('Select a service')
      return
    }

    setBusy(true)
    setMsg('')

    try {
      await saveEnquiry({
        type: 'hero',
        source: 'Home hero',
        name: name.trim(),
        email: email.trim(),
        phone: contact,
        message: `Service enquiry: ${service}`,
        meta: { service },
      })

      setName('')
      setEmail('')
      setContact('')
      setService('')
      setMsg('Thank you! We will call you soon.')
    } catch (err) {
      setMsg(err.message)
    } finally {
      setBusy(false)
    }
  }

  const formFields = (compact) => (
    <>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value.replace(/[^A-Za-z\s.'-]/g, ''))
        }
        className={`w-full min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted ${
          compact
            ? 'border-0 bg-transparent'
            : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
        }`}
      />

      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`w-full min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted ${
          compact
            ? 'border-0 bg-transparent'
            : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
        }`}
      />

      {compact && <div className="h-8 w-px shrink-0 bg-black/10" />}

      <input
        type="tel"
        inputMode="numeric"
        maxLength={10}
        value={contact}
        onChange={(e) => setContact(digitsOnly(e.target.value, 10))}
        placeholder="Contact Number"
        className={`w-full min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-pc-forest-text outline-none placeholder:text-pc-muted ${
          compact
            ? 'border-0 bg-transparent'
            : 'border-[1.5px] border-pc-green-mid/60 bg-[#F4F6F4]'
        }`}
      />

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
          <option value="" disabled>
            Select Service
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
          alt="PestCure® technician at work"
          className="
            absolute
            inset-0
            block
            h-full
            w-full
            object-cover
            object-center
            sm:hidden
          "
        />

        {/* DESKTOP BACKGROUND */}

        <img
          src={dummy.hero}
          alt=""
          aria-hidden="true"
          className="
            hidden
            sm:absolute
            sm:inset-0
            sm:block
            sm:h-full
            sm:w-full
            sm:object-cover
            sm:object-center
          "
        />

        {/* OVERLAY */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-pc-forest-deep/25
            via-pc-forest/20
            to-pc-forest-deep/55
          "
        />
      </div>

      {/* HERO CONTENT */}

      <div
        className="
          relative
          flex
          w-full
          flex-col
          items-center
          px-4
          pb-8
          pt-6
          text-center

          sm:min-h-[78vh]
          sm:justify-center
          sm:px-6
          sm:pb-44
          sm:pt-12

          lg:px-8
        "
      >

        {/* BADGE */}

        <div
          className="
            mb-5
            inline-flex
            max-w-full
            flex-wrap
            items-center
            justify-center
            gap-2
            rounded-full
            bg-pc-green/55
            px-3
            py-1.5
            text-center
            text-sm
            font-medium
            text-white
            shadow-sm
            backdrop-blur-sm

            sm:mb-6
            sm:px-4
          "
        >
          {/* <Shield className="h-4 w-4 fill-white text-white" /> */}

          {/* <span className="text-sm font-semibold leading-snug sm:text-xl">
            60,000+ HAPPY CUSTOMERS · Since 2001
          </span> */}
        </div>

        {/* HEADING */}

        <h1
          className="
            mt-6
            max-w-6xl
            text-3xl
            font-extrabold
            leading-tight
            tracking-tight

            sm:mt-0
            sm:text-6xl
            sm:leading-tight

            md:text-7xl

            lg:text-7xl
            lg:leading-[1.1]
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

        {/* SUBTITLE */}

        {/* <p
          className="
            mt-4
            text-sm
            text-white/90

            sm:mt-5
            sm:text-lg
          "
        >
          SAFE, ECO-FRIENDLY PEST CONTROL, PAN INDIA.
        </p> */}

        {/* MOBILE FORM */}

        <div className="mt-7 w-full sm:hidden">
          <form
            onSubmit={onSubmit}
            className="
              flex
              w-full
              flex-col
              gap-2
              rounded-2xl
              border-[1.5px]
              border-pc-green-mid
              bg-white
              p-3
              shadow-xl
              focus-within:border-pc-green
            "
          >
            {formFields(false)}
          </form>

          {msg ? (
            <p className="mt-2 text-center text-xs font-semibold text-white">
              {msg}
            </p>
          ) : null}

          <p
            className="
              mt-3
              text-center
              text-sm
              font-medium
              leading-relaxed
              text-white
              drop-shadow
            "
          >
            Tell us what you need. Our team will help you
            find the right solution.
          </p>
        </div>
      </div>

      {/* DESKTOP FORM */}

      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-8
          z-10
          hidden
          px-6

          sm:block
          lg:px-8
        "
      >
        <div
          className="
            pointer-events-auto
            mx-auto
            w-full
            max-w-5xl
          "
        >
          <form
            onSubmit={onSubmit}
            className="
              pc-search-shell
              flex
              w-full
              flex-row
              items-center
              gap-0
              rounded-full
              border-[1.5px]
              border-pc-green-mid
              bg-white
              p-1.5
              shadow-xl
              focus-within:border-pc-green
              focus-within:shadow-[0_0_0_2px_rgba(201,168,75,0.28)]
            "
          >
            {formFields(true)}
          </form>

          {msg ? (
            <p className="mt-2 text-center text-sm font-semibold text-white">
              {msg}
            </p>
          ) : null}

          <p
            className="
              mt-3
              text-center
              text-base
              font-medium
              text-white
              drop-shadow
            "
          >
            Tell us what you need. Our team will help you
            find the right solution.
          </p>
        </div>
      </div>
    </section>
  )
}

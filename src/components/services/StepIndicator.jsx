import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Space' },
  { id: 2, label: 'Type' },
  { id: 3, label: 'Services' },
]

export default function StepIndicator({ current }) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-2 rounded-full bg-white p-2 shadow-[0_8px_30px_rgba(6,54,29,0.18)] sm:gap-1">
      {steps.map((step) => {
        const done = current > step.id
        const active = current === step.id

        return (
          <div
            key={step.id}
            className={`inline-flex min-w-[7.5rem] flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition sm:min-w-0 ${
              done
                ? 'bg-white text-pc-green'
                : active
                  ? 'border-[1.5px] border-pc-green bg-white text-pc-green'
                  : 'bg-white text-pc-muted'
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                done
                  ? 'bg-pc-green text-white'
                  : active
                    ? 'bg-pc-green text-white'
                    : 'bg-[#E8F2EA] text-pc-green/70'
              }`}
            >
              {done ? (
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              ) : (
                step.id
              )}
            </span>
            {step.label}
          </div>
        )
      })}
    </div>
  )
}

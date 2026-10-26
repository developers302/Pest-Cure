import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Space' },
  { id: 2, label: 'Type' },
  { id: 3, label: 'Services' },
]

export default function StepIndicator({ current }) {
  return (
    <div className="mx-auto flex w-fit flex-wrap items-center justify-center gap-2 rounded-full bg-white p-1.5 shadow-lg sm:gap-1">
      {steps.map((step) => {
        const done = current > step.id
        const active = current === step.id

        return (
          <div
            key={step.id}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              done
                ? 'bg-pc-green text-white'
                : active
                  ? 'border-2 border-pc-green bg-white text-pc-green'
                  : 'bg-transparent text-pc-muted'
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                done
                  ? 'bg-white/20 text-white'
                  : active
                    ? 'bg-pc-green text-white'
                    : 'bg-black/5 text-pc-muted'
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : step.id}
            </span>
            {step.label}
          </div>
        )
      })}
    </div>
  )
}

import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Space' },
  { id: 2, label: 'Type' },
  { id: 3, label: 'Services' },
]

export default function StepIndicator({ current, onStepClick }) {
  return (
    <div className="flex w-full max-w-xl items-center justify-center gap-2 sm:gap-3">
      {steps.map((step) => {
        const done = current > step.id
        const active = current === step.id

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onStepClick?.(step.id)}
            aria-current={active ? 'step' : undefined}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2.5 text-xs font-semibold shadow-[0_6px_20px_rgba(6,54,29,0.14)] transition hover:-translate-y-0.5 hover:shadow-md sm:gap-2 sm:px-5 sm:py-3 sm:text-sm ${
              active
                ? 'border-[1.5px] border-pc-green text-pc-forest-text'
                : 'border border-[#DDEBE0] text-pc-forest-text'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold sm:h-7 sm:w-7 sm:text-xs ${
                done
                  ? 'bg-[#E4F0EA] text-pc-green-mid'
                  : active
                    ? 'bg-pc-green text-white'
                    : 'bg-[#E4F0EA] text-pc-green/55'
              }`}
            >
              {done ? (
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              ) : (
                step.id
              )}
            </span>
            <span className="leading-none">{step.label}</span>
          </button>
        )
      })}
    </div>
  )
}

import type { LucideIcon } from "lucide-react"

type Step = {
  icon: LucideIcon
  title: string
  detail: string
  short: string
}

/** Circular “how it works” diagram — 4 steps around a ring. */
export default function ProcessCycle({
  steps,
  centerLabel,
}: {
  steps: [Step, Step, Step, Step]
  centerLabel: string
}) {
  // Positions: top, right, bottom, left (clock order starting at 12)
  const slots = [
    { x: 50, y: 12 },
    { x: 88, y: 50 },
    { x: 50, y: 88 },
    { x: 12, y: 50 },
  ]

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r="28"
            fill="none"
            stroke="#a5f3fc"
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
          <circle cx="50" cy="50" r="28" fill="none" stroke="#0891b2" strokeWidth="0.6" opacity="0.35" />
          {/* Direction arrows on the ring */}
          {[ -20, 70, 160, 250 ].map((deg) => {
            const rad = (deg * Math.PI) / 180
            const x = 50 + 28 * Math.cos(rad)
            const y = 50 + 28 * Math.sin(rad)
            return (
              <circle key={deg} cx={x} cy={y} r="1.1" fill="#0891b2" />
            )
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 z-10 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-cyan-700 text-center text-white shadow-lg">
          <span className="px-2 text-[0.65rem] font-bold leading-tight sm:text-xs">{centerLabel}</span>
        </div>

        {steps.map((step, i) => {
          const Icon = step.icon
          const { x, y } = slots[i]
          return (
            <div
              key={step.short}
              className="absolute z-20 flex w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className="flex size-11 items-center justify-center rounded-full border-2 border-cyan-600 bg-white text-cyan-700 shadow-md sm:size-12">
                <Icon className="size-5 sm:size-6" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[0.65rem] font-bold leading-tight text-slate-800 shadow-sm sm:text-xs">
                {step.short}
              </span>
            </div>
          )
        })}
      </div>

      <ol className="mt-6 space-y-3">
        {steps.map(({ icon: Icon, title, detail }, i) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cyan-700 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 sm:text-base">
                <Icon className="size-4 shrink-0 text-cyan-700" aria-hidden />
                {title}
              </h3>
              <p className="mt-0.5 text-sm leading-snug text-slate-600">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

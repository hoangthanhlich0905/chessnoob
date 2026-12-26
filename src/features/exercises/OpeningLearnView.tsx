import type { OpeningMoveStep } from '@models/opening.types'
export function OpeningLearnView({
  step,
  busy,
  trap,
}: {
  step: OpeningMoveStep
  busy: boolean
  trap: (san: string, line: string[]) => void
}) {
  return (
    <>
      <b>{step.goal}</b>
      {step.thinking !== step.goal && <p>{step.thinking}</p>}
      {step.commonMistakes?.map((m) => (
        <button
          disabled={busy}
          key={m.wrongSan}
          onClick={() => trap(m.wrongSan, m.refutationLine)}
        >
          Xem bẫy {m.wrongSan}
        </button>
      ))}
    </>
  )
}

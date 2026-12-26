import { Eye, EyeOff } from 'lucide-react'
import type { OpeningMoveStep } from '@models/opening.types'

export function OpeningLearnView({
  step,
  busy,
  trap,
  showVisuals,
  toggleVisuals,
  activeVisual,
  setActiveVisual,
}: {
  step: OpeningMoveStep
  busy: boolean
  trap: (san: string, line: string[]) => void
  showVisuals: boolean
  toggleVisuals: () => void
  activeVisual: number | null
  setActiveVisual: (index: number | null) => void
}) {
  const visuals = step.visuals ?? []
  const labeled = visuals
    .map((v, idx) => ({ v, idx }))
    .filter(({ v }) => Boolean(v.label))

  return (
    <>
      <b>{step.goal}</b>
      {labeled.length > 0 && (
        <div className="visualLegend">
          <div className="row visualLegendHead">
            <small>Trực quan trên bàn cờ</small>
            <button
              type="button"
              className="bare visualToggle"
              aria-pressed={showVisuals}
              onClick={toggleVisuals}
            >
              {showVisuals ? <Eye size={14} /> : <EyeOff size={14} />}
              {showVisuals ? 'Đang hiện' : 'Đang ẩn'}
            </button>
          </div>
          {showVisuals && (
            <div className="visualChips">
              <span className="visualChip kind-move">
                <i className="swatch" aria-hidden="true" />
                <span>Nước đi · {step.san}</span>
              </span>
              {labeled.map(({ v, idx }) => {
                const text = v.label ?? ''
                const dupSq =
                  text.includes(v.to) && (!v.from || text.includes(v.from))
                return (
                  <button
                    type="button"
                    key={idx}
                    className={
                      'visualChip kind-' +
                      v.kind +
                      (activeVisual === idx ? ' active' : '')
                    }
                    onMouseEnter={() => setActiveVisual(idx)}
                    onMouseLeave={() => setActiveVisual(null)}
                    onClick={() =>
                      setActiveVisual(activeVisual === idx ? null : idx)
                    }
                  >
                    <i className="swatch" aria-hidden="true" />
                    <span>{text}</span>
                    {!dupSq && (
                      <small className="visualSq">
                        {v.from ? v.from + '→' + v.to : v.to}
                      </small>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
      {step.thinking !== step.goal && (
        <p className="openingPlan">{step.thinking}</p>
      )}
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

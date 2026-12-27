import { Eye, EyeOff } from 'lucide-react'
import type { OpeningMoveStep } from '@models/opening.types'

export function OpeningLearnView({
  step,
  lastOpp,
  busy,
  trap,
  showVisuals,
  toggleVisuals,
  activeVisual,
  setActiveVisual,
}: {
  step: OpeningMoveStep
  lastOpp?: { sideLabel: string; san: string; goal: string }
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
      {lastOpp && (
        <div className="oppContext">
          <small>
            <b>
              {lastOpp.sideLabel} vừa đi {lastOpp.san}:
            </b>{' '}
            {lastOpp.goal}
          </small>
        </div>
      )}
      <p className="moveReason">{step.goal}</p>
      {labeled.length > 0 && (
        <div className="visualLegend">
          <div className="row visualLegendHead">
            <small>Ý chính trên bàn cờ</small>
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
              {labeled.map(({ v, idx }) => (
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
                  <span>{v.label}</span>
                </button>
              ))}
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

import { Check, ChevronDown, Info, SlidersHorizontal } from 'lucide-react'
import {
  FOCUS_AREAS,
  PLAN_PRESETS,
  type PresetGuide,
} from '@content/plan/guides'
import type {
  FocusAreaId,
  PlanPresetId,
  TrainingPlan,
} from '@models/plan.types'

const focusTitles: Record<FocusAreaId, string> = {
  safety: 'An toàn quân',
  tactics: 'Phản xạ chiến thuật',
  strategy: 'Kế hoạch trung cuộc',
  endgame: 'Kỹ thuật tàn cuộc',
  openings: 'Khai cuộc thực chiến',
  calculation: 'Tính biến sâu',
}

export function FocusArt({ id }: { id: FocusAreaId }) {
  return (
    <img
      className="focusArt"
      src={import.meta.env.BASE_URL + 'prints/' + id + '.webp'}
      alt=""
    />
  )
}

export function FocusChoices({
  value,
  choose,
}: {
  value: FocusAreaId
  choose: (id: FocusAreaId) => void
}) {
  return (
    <div className="focusGrid" role="group" aria-label="Chọn trọng tâm">
      {Object.values(FOCUS_AREAS).map((area) => (
        <button
          type="button"
          key={area.id}
          className="focusChoice"
          aria-pressed={value === area.id}
          title={area.name}
          onClick={() => choose(area.id)}
        >
          <FocusArt id={area.id} />
          <span className="grow">
            <b>{focusTitles[area.id]}</b>
            <small>{area.shortDesc}</small>
          </span>
          {value === area.id && (
            <span className="selectionMark">
              <Check size={13} strokeWidth={3} />
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

const presets = PLAN_PRESETS.filter(({ id }) => id !== 'custom')
const custom = PLAN_PRESETS.find(({ id }) => id === 'custom')!

export function PresetChoices({
  plan,
  choose,
  inspect,
  expanded,
  expand,
}: {
  plan: TrainingPlan
  choose: (id: PlanPresetId) => void
  inspect: (spec: PresetGuide) => void
  expanded: boolean
  expand: (open: boolean) => void
}) {
  return (
    <div className="presetGrid" role="group" aria-label="Mức độ kế hoạch">
      {presets.map((spec) => {
        const selected = spec.id === plan.preset
        return (
          <div
            key={spec.id}
            className={'presetCard' + (selected ? ' selected' : '')}
          >
            <button
              type="button"
              className="presetPick"
              onClick={() => choose(spec.id)}
              aria-pressed={selected}
            >
              <img
                src={import.meta.env.BASE_URL + 'prints/' + spec.id + '.webp'}
                alt=""
              />
              {selected && (
                <span className="selectionMark">
                  <Check size={15} strokeWidth={3} />
                </span>
              )}
              <span className="presetText">
                <b>{spec.id === 'bootcamp' ? 'Chuyên sâu' : spec.name}</b>
                <span>{spec.durationLabel}</span>
                <small>{spec.weeklyHoursLabel}</small>
              </span>
            </button>
            {spec.badge && <span className="recommended">{spec.badge}</span>}
            <button
              className="bare infoBtn"
              type="button"
              aria-label={'Chi tiết gói ' + spec.name}
              onClick={() => inspect(spec)}
            >
              <Info size={14} /> Chi tiết
            </button>
          </div>
        )
      })}
      <div
        className={'customRow' + (plan.preset === 'custom' ? ' selected' : '')}
      >
        <button
          type="button"
          className="customChoice"
          aria-pressed={plan.preset === 'custom'}
          onClick={() => choose('custom')}
        >
          <span className="tuneIcon">
            <SlidersHorizontal size={21} />
          </span>
          <span className="grow">
            <b>Tự tùy chỉnh</b>
            <small>
              {7 - plan.restDays.length} buổi/tuần · {plan.weeklySlowGames} ván
              chậm · {plan.weeklyLessons} bài học
            </small>
          </span>
          {plan.preset === 'custom' && (
            <span className="selectionMark">
              <Check size={14} strokeWidth={3} />
            </span>
          )}
        </button>
        <button
          className="bare customInfo"
          type="button"
          onClick={() => inspect(custom)}
          aria-label="Chi tiết gói tự tùy chỉnh"
        >
          <Info size={17} />
        </button>
        <button
          className="bare toggleSchedule"
          type="button"
          aria-controls="weekly-options"
          aria-expanded={expanded}
          onClick={() => expand(!expanded)}
        >
          {expanded ? 'Thu gọn' : 'Lịch tuần'} <ChevronDown size={16} />
        </button>
      </div>
    </div>
  )
}

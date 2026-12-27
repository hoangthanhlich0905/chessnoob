import {
  BookOpen,
  CalendarDays,
  CheckCheck,
  ChessKnight,
  Clock3,
  Eye,
  Pencil,
  RefreshCw,
  Timer,
} from 'lucide-react'
import { FOCUS_AREAS, PLAN_PRESETS } from '@content/plan/guides'
import { WEEKDAY_SHORT } from '@engine/plan.engine'
import type { TrainingPlan } from '@models/plan.types'
import { FocusArt } from './PlanChoices'

export function PlanSummary({
  plan,
  go,
}: {
  plan: TrainingPlan
  go: (step: number) => void
}) {
  const preset =
    PLAN_PRESETS.find(({ id }) => id === plan.preset) ?? PLAN_PRESETS[1]
  const resting = plan.restDays.map((d) => WEEKDAY_SHORT[d]).join(', ')
  const goals = [
    [
      ChessKnight,
      plan.weeklySlowGames + ' ván chậm',
      'Từ ' + plan.minTimeControlLabel + ' · mỗi tuần',
    ],
    [Timer, plan.tacticsMinutes + ' phút', 'Chiến thuật/buổi'],
    [Eye, plan.visionDaysPerWeek + ' buổi', 'Tầm nhìn/tuần'],
    [BookOpen, plan.weeklyLessons + ' bài', 'Bài học/tuần'],
  ] as const
  return (
    <div className="summarySheet">
      <div className="summaryCard">
        <div className="summaryCover">
          <div className="row">
            <h2>{plan.preset === 'custom' ? 'Lịch cá nhân' : preset.name}</h2>
            <button
              type="button"
              className="bare"
              onClick={() => go(2)}
              aria-label="Chỉnh lịch luyện"
            >
              <Pencil size={15} /> Chỉnh lịch
            </button>
          </div>
          <div className="inline wrap">
            <CalendarDays size={16} /> {7 - plan.restDays.length} buổi/tuần
            {plan.anchorTime && (
              <>
                <Clock3 size={16} /> {plan.anchorTime}
              </>
            )}
            <span>· {resting ? 'Nghỉ ' + resting : 'Không nghỉ'}</span>
          </div>
        </div>
        <div className="goalStrip">
          {goals.map(([Icon, text, label]) => (
            <div key={label}>
              <Icon size={21} />
              <b>{text}</b>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <button type="button" className="summaryFocus" onClick={() => go(3)}>
          <FocusArt id={plan.focusArea} />
          <span className="grow">
            <small>Trọng tâm {plan.focusWeeks} tuần</small>
            <b>{FOCUS_AREAS[plan.focusArea].name}</b>
          </span>
          <Pencil size={17} />
        </button>
      </div>
      <div className="trackingModes">
        <div>
          <b>
            <RefreshCw size={16} /> Tự động cập nhật
          </b>
          <small>
            Ván đấu và Elo từ tài khoản đã liên kết, bài học và ôn tập FSRS trên
            ChessNoob.
          </small>
        </div>
        <div>
          <b>
            <CheckCheck size={18} /> Tự đánh dấu
          </b>
          <small>
            Tầm nhìn, chiến thuật ngoài ứng dụng, hậu kiểm
            {plan.includeDuolingo ? ' và Duolingo Chess' : ''}.
          </small>
        </div>
      </div>
    </div>
  )
}

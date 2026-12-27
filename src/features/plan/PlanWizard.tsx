import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  Link2,
  Loader2,
  RefreshCw,
  Sliders,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import type { Progress } from '@models/progress.types'
import type {
  EloSourceKey,
  FocusAreaId,
  PlanPresetId,
  TrainingPlan,
} from '@models/plan.types'
import {
  FOCUS_AREAS,
  PLAN_PRESETS,
  type PresetGuide,
} from '@content/plan/guides'
import {
  ELO_SOURCE_LABELS,
  applyRatingsToProgress,
  fetchChesscomProfile,
  fetchLichessProfile,
  syncLinkedPlatforms,
} from '@engine/platforms.service'
import { WEEKDAY_SHORT, buildPlanFromPreset } from '@engine/plan.engine'
import { day } from '@engine/fsrs.engine'
import { edit, read } from '@engine/storage.db'
import { Pop } from '@shared/ui'
import { FlowText } from '../welcome/FlowText'

const TIME_CONTROL_OPTIONS: { sec: number; label: string; desc: string }[] = [
  { sec: 600, label: '10+0', desc: 'Rapid 10 phút' },
  { sec: 600, label: '10+5', desc: 'Rapid 10+5 (gọn)' },
  { sec: 900, label: '15+10', desc: 'Rapid 15+10 (chuẩn)' },
  { sec: 1800, label: '30+0', desc: 'Cờ chậm 30 phút' },
  { sec: 1800, label: '30+20', desc: 'Classical 30+20' },
]

export interface PlanWizardProps {
  initial: Progress
  mode: 'onboarding' | 'edit'
  onBackFromStep1?: () => void
  onFinish: (startTour: boolean) => void
}

export function PlanWizard({
  initial,
  mode,
  onBackFromStep1,
  onFinish,
}: PlanWizardProps) {
  const [step, setStep] = useState(1)
  const [stepDir, setStepDir] = useState<1 | -1>(1)
  const [displayName, setDisplayName] = useState(initial.settings.displayName)
  const [lichess, setLichess] = useState(initial.accounts.lichess)
  const [chesscom, setChesscom] = useState(initial.accounts.chesscom)
  const [preferredTrainer, setPreferredTrainer] = useState<
    'lichess' | 'chesscom' | 'both'
  >(initial.accounts.preferredTrainer)
  const [primarySource, setPrimarySource] = useState<EloSourceKey>(
    initial.accounts.primarySource,
  )
  const [fetchedRatings, setFetchedRatings] = useState<
    Partial<Record<EloSourceKey, number>>
  >(() => {
    const out: Partial<Record<EloSourceKey, number>> = {}
    for (const [k, v] of Object.entries(initial.elo.currentBySource)) {
      if (v) out[k as EloSourceKey] = v.rating
    }
    return out
  })
  const [manualElo, setManualElo] = useState(() =>
    initial.elo.currentBySource.manual
      ? String(initial.elo.currentBySource.manual.rating)
      : '',
  )
  const [checking, setChecking] = useState(false)
  const [checkMsg, setCheckMsg] = useState<{
    kind: 'ok' | 'warn' | 'err'
    text: string
  } | null>(null)

  const [plan, setPlan] = useState<TrainingPlan>(() =>
    structuredClone(initial.plan),
  )
  const [inspectPreset, setInspectPreset] = useState<PresetGuide | null>(null)

  function go(next: number) {
    setStepDir(next >= step ? 1 : -1)
    setStep(next)
  }

  function inferStage(): 'foundation' | 'intermediate' | 'advanced' {
    const val =
      fetchedRatings[primarySource] ??
      fetchedRatings.lichess_rapid ??
      fetchedRatings.chesscom_rapid ??
      (Number(manualElo) || 0)
    if (!val) return 'intermediate'
    const equiv = primarySource.startsWith('lichess') ? val - 200 : val
    if (equiv < 1200) return 'foundation'
    if (equiv < 1650) return 'intermediate'
    return 'advanced'
  }

  async function checkAccounts() {
    const li = lichess.trim().replace(/^@+/, '')
    const cc = chesscom.trim().replace(/^@+/, '')
    if (!li && !cc) {
      setCheckMsg({
        kind: 'warn',
        text: 'Nhập ít nhất 1 tên tài khoản Lichess hoặc Chess.com để kiểm tra.',
      })
      return
    }
    setChecking(true)
    setCheckMsg(null)
    const nextRatings: Partial<Record<EloSourceKey, number>> = {
      ...fetchedRatings,
    }
    const notes: string[] = []
    let anyOk = false

    const [liRes, ccRes] = await Promise.all([
      li ? fetchLichessProfile(li) : Promise.resolve(null),
      cc ? fetchChesscomProfile(cc) : Promise.resolve(null),
    ])

    if (liRes) {
      if (liRes.ok) {
        anyOk = true
        setLichess(liRes.username)
        Object.assign(nextRatings, liRes.ratings)
        notes.push(
          `Lichess @${liRes.username}: ${
            liRes.ratings.lichess_rapid
              ? 'Rapid ' + liRes.ratings.lichess_rapid
              : liRes.ratings.lichess_blitz
                ? 'Blitz ' + liRes.ratings.lichess_blitz
                : 'Đã kết nối'
          }`,
        )
      } else if (liRes.message) {
        notes.push(liRes.message)
      }
    }
    if (ccRes) {
      if (ccRes.ok) {
        anyOk = true
        setChesscom(ccRes.username)
        Object.assign(nextRatings, ccRes.ratings)
        notes.push(
          `Chess.com @${ccRes.username}: ${
            ccRes.ratings.chesscom_rapid
              ? 'Rapid ' + ccRes.ratings.chesscom_rapid
              : ccRes.ratings.chesscom_blitz
                ? 'Blitz ' + ccRes.ratings.chesscom_blitz
                : 'Đã kết nối'
          }`,
        )
      } else if (ccRes.message) {
        notes.push(ccRes.message)
      }
    }

    setFetchedRatings(nextRatings)
    if (li && cc) setPreferredTrainer('both')
    else if (cc && !li) setPreferredTrainer('chesscom')
    else if (li && !cc) setPreferredTrainer('lichess')

    const availableKeys = Object.keys(nextRatings) as EloSourceKey[]
    if (!nextRatings[primarySource] && availableKeys.length) {
      const priority: EloSourceKey[] = [
        'lichess_rapid',
        'chesscom_rapid',
        'lichess_classical',
        'lichess_blitz',
        'chesscom_blitz',
        'manual',
      ]
      const pick = priority.find((k) => nextRatings[k]) ?? availableKeys[0]
      setPrimarySource(pick)
    }

    setCheckMsg({
      kind: anyOk ? 'ok' : 'warn',
      text: notes.join(' · ') || 'Đã kiểm tra xong.',
    })
    setChecking(false)
  }

  function selectPreset(id: PlanPresetId) {
    if (id === 'custom') {
      setPlan((prev) => ({
        ...prev,
        preset: 'custom',
      }))
      return
    }
    const built = buildPlanFromPreset(
      id,
      inferStage(),
      day(),
      plan.includeDuolingo,
    )
    setPlan((prev) => ({
      ...built,
      startedAt: mode === 'edit' ? prev.startedAt : built.startedAt,
      busyDays: prev.busyDays,
    }))
  }

  function toggleRestDay(wd: number) {
    setPlan((prev) => {
      const exists = prev.restDays.includes(wd)
      const nextRest = exists
        ? prev.restDays.filter((x) => x !== wd)
        : prev.restDays.length >= 4
          ? prev.restDays
          : [...prev.restDays, wd].sort()
      return {
        ...prev,
        preset: 'custom',
        restDays: nextRest,
        daysPerWeek: 7 - nextRest.length,
      }
    })
  }

  async function saveAll(startTour: boolean) {
    const today = day()
    const li = lichess.trim().replace(/^@+/, '')
    const cc = chesscom.trim().replace(/^@+/, '')
    const ratingsToSave: Partial<Record<EloSourceKey, number>> = {
      ...fetchedRatings,
    }
    const mNum = Number(manualElo)
    if (Number.isFinite(mNum) && mNum >= 200 && mNum <= 3500) {
      ratingsToSave.manual = Math.round(mNum)
    }
    const chosenPrimary: EloSourceKey =
      ratingsToSave[primarySource]
        ? primarySource
        : ratingsToSave.lichess_rapid
          ? 'lichess_rapid'
          : ratingsToSave.chesscom_rapid
            ? 'chesscom_rapid'
            : ratingsToSave.lichess_classical
              ? 'lichess_classical'
              : ratingsToSave.lichess_blitz
                ? 'lichess_blitz'
                : ratingsToSave.chesscom_blitz
                  ? 'chesscom_blitz'
                  : ratingsToSave.manual
                    ? 'manual'
                    : li
                      ? 'lichess_rapid'
                      : cc
                        ? 'chesscom_rapid'
                        : 'manual'

    await edit((d) => {
      d.settings.displayName = displayName.trim().slice(0, 28)
      d.settings.introduced = true
      if (mode === 'onboarding') d.settings.tour = startTour ? 0 : -1
      d.accounts.lichess = li
      d.accounts.chesscom = cc
      d.accounts.primarySource = chosenPrimary
      d.accounts.preferredTrainer = preferredTrainer
      applyRatingsToProgress(d, ratingsToSave, today)
      d.plan = {
        ...plan,
        configured: true,
        startedAt: mode === 'edit' && d.plan.startedAt ? d.plan.startedAt : today,
        focusStartedAt:
          mode === 'edit' && d.plan.focusArea === plan.focusArea
            ? d.plan.focusStartedAt
            : today,
      }
      if (plan.includeWoodpecker && !d.woodpecker.active) {
        d.woodpecker.active = true
        d.woodpecker.cycleStartedAt = today
      }
    })

    // Fire background sync right away so game history & Elo snapshots populate immediately
    if (li || cc) {
      const snap = read()
      syncLinkedPlatforms(snap, true)
        .then((res) => {
          if (res.skipped) return
          edit((d) => {
            d.accounts.lastSyncedAt = Date.now()
            d.accounts.lastSyncStatus = res.status
            applyRatingsToProgress(d, res.ratings, day())
            d.recentGames = res.games
          })
        })
        .catch(() => {})
    }

    onFinish(startTour)
  }

  const availableRatingKeys = (
    Object.keys(fetchedRatings) as EloSourceKey[]
  ).filter((k) => Boolean(fetchedRatings[k]))

  const activePresetSpec =
    PLAN_PRESETS.find((x) => x.id === plan.preset) ?? PLAN_PRESETS[1]

  return (
    <div className={mode === 'onboarding' ? 'setupBody planWizard' : 'stack planWizardModal'}>
      <div className="stepCount">
        <span>Bước {step} / 4</span>
        {[1, 2, 3, 4].map((k) => (
          <i className={k <= step ? 'passed' : ''} key={k} />
        ))}
      </div>

      <form
        key={step}
        className={'stack popIn ' + (stepDir > 0 ? 'fromNext' : 'fromPrev')}
        onSubmit={(e) => {
          e.preventDefault()
          if (step === 4) saveAll(mode === 'onboarding')
          else go(step + 1)
        }}
      >
        {mode === 'onboarding' ? (
          <h1>
            <FlowText
              heading
              pace="setup"
              delay={50}
              text={
                step === 1
                  ? 'Hồ sơ & tài khoản cờ'
                  : step === 2
                    ? 'Chọn mức độ kế hoạch'
                    : step === 3
                      ? 'Trọng tâm 2 tuần đầu'
                      : 'Xác nhận kế hoạch'
              }
            />
          </h1>
        ) : (
          <h3 className="wizardSubhead">
            {step === 1
              ? 'Tài khoản Lichess / Chess.com'
              : step === 2
                ? 'Mức độ kế hoạch & lịch tuần'
                : step === 3
                  ? 'Trọng tâm & tùy chọn'
                  : 'Xác nhận thay đổi'}
          </h3>
        )}

        {step === 1 && (
          <div className="stack wizardFields">
            <label className="stack field">
              <b>Tên hiển thị</b>
              <input
                autoFocus={mode === 'onboarding'}
                placeholder="Tên hoặc biệt danh"
                value={displayName}
                maxLength={28}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </label>

            <div className="panel stack accountBox">
              <div className="row">
                <b>
                  <Link2 size={16} /> Lichess & Chess.com
                </b>
                <small>Tùy chọn · nhập được cả 2</small>
              </div>
              <small>Dùng để tự đếm ván chậm và tính +Elo (không cần mật khẩu).</small>
              <div className="twoCols">
                <label className="stack field">
                  <small>Lichess</small>
                  <input
                    placeholder="Username Lichess"
                    value={lichess}
                    onChange={(e) => setLichess(e.target.value)}
                  />
                </label>
                <label className="stack field">
                  <small>Chess.com</small>
                  <input
                    placeholder="Username Chess.com"
                    value={chesscom}
                    onChange={(e) => setChesscom(e.target.value)}
                  />
                </label>
              </div>
              <button
                type="button"
                className="btn"
                disabled={checking || (!lichess.trim() && !chesscom.trim())}
                onClick={checkAccounts}
              >
                {checking ? (
                  <>
                    <Loader2 size={16} className="spin" /> Đang kiểm tra…
                  </>
                ) : (
                  <>
                    <RefreshCw size={16} /> Lấy Elo hiện tại
                  </>
                )}
              </button>

              {checkMsg && (
                <div className={'syncHint ' + checkMsg.kind}>{checkMsg.text}</div>
              )}

              {availableRatingKeys.length > 0 && (
                <div className="stack field">
                  <small>Thước đo Elo chính:</small>
                  <div className="chipGrid">
                    {availableRatingKeys.map((k) => (
                      <button
                        type="button"
                        key={k}
                        className="chipBtn"
                        aria-pressed={primarySource === k}
                        onClick={() => setPrimarySource(k)}
                      >
                        {ELO_SOURCE_LABELS[k]}: <b>{fetchedRatings[k]}</b>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <label className="stack field">
              <small>Hoặc nhập Elo hiện tại thủ công (tùy chọn):</small>
              <input
                type="number"
                inputMode="numeric"
                min={200}
                max={3200}
                placeholder="VD: 1350"
                value={manualElo}
                onChange={(e) => setManualElo(e.target.value)}
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="stack">
            <div className="presetGrid">
              {PLAN_PRESETS.map((preset) => {
                const active = plan.preset === preset.id
                return (
                  <div
                    key={preset.id}
                    className={'presetCard ' + (active ? 'selected' : '')}
                    onClick={() => selectPreset(preset.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        selectPreset(preset.id)
                      }
                    }}
                  >
                    <div className="row">
                      <div className="inline">
                        <b>{preset.name}</b>
                        {preset.badge && (
                          <span className="pill accent">{preset.badge}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="bare infoBtn"
                        title={'Chi tiết gói ' + preset.name}
                        onClick={(e) => {
                          e.stopPropagation()
                          setInspectPreset(preset)
                        }}
                      >
                        <CircleHelp size={16} /> Chi tiết
                      </button>
                    </div>
                    <small className="presetMeta">
                      {preset.durationLabel} · {preset.weeklyHoursLabel}
                    </small>
                    <p className="presetDesc">{preset.summary}</p>
                    {active && (
                      <span className="presetSelectedTag">
                        <Check size={14} /> Đang chọn
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="panel stack customPanel">
              <div className="row">
                <b>
                  <Sliders size={16} />{' '}
                  {plan.preset === 'custom'
                    ? 'Tùy chỉnh chi tiết lịch của bạn'
                    : 'Tinh chỉnh nhanh (tùy chọn)'}
                </b>
                <small>{7 - plan.restDays.length} buổi/tuần</small>
              </div>

              <div className="stack field">
                <small>Chọn ngày nghỉ cờ trong tuần (nên nghỉ ít nhất 1 ngày):</small>
                <div className="weekPick">
                  {WEEKDAY_SHORT.map((lbl, idx) => {
                    const isRest = plan.restDays.includes(idx)
                    return (
                      <button
                        type="button"
                        key={lbl}
                        aria-pressed={isRest}
                        className={isRest ? 'restPicked' : ''}
                        onClick={() => toggleRestDay(idx)}
                      >
                        {lbl}
                        <span>{isRest ? 'Nghỉ' : 'Học'}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="twoCols">
                <label className="stack field">
                  <small>Số ván chậm / tuần</small>
                  <select
                    value={plan.weeklySlowGames}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        weeklySlowGames: Number(e.target.value),
                      })
                    }
                  >
                    {[2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} ván / tuần
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack field">
                  <small>Ngưỡng thời gian ván chậm</small>
                  <select
                    value={plan.minTimeControlLabel}
                    onChange={(e) => {
                      const opt =
                        TIME_CONTROL_OPTIONS.find(
                          (x) => x.label === e.target.value,
                        ) ?? TIME_CONTROL_OPTIONS[2]
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        minTimeControlSec: opt.sec,
                        minTimeControlLabel: opt.label,
                      })
                    }}
                  >
                    {TIME_CONTROL_OPTIONS.map((o) => (
                      <option key={o.label} value={o.label}>
                        ≥ {o.label} ({o.desc})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack field">
                  <small>Chiến thuật mỗi buổi</small>
                  <select
                    value={plan.tacticsMinutes}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        tacticsMinutes: Number(e.target.value),
                      })
                    }
                  >
                    {[10, 15, 20, 25, 30, 40].map((m) => (
                      <option key={m} value={m}>
                        {m} phút / buổi
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack field">
                  <small>Buổi luyện Tầm nhìn / tuần</small>
                  <select
                    value={plan.visionDaysPerWeek}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        visionDaysPerWeek: Number(e.target.value),
                      })
                    }
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n === 0 ? 'Tắt mục Tầm nhìn' : `${n} buổi / tuần`}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack field">
                  <small>Bài học ChessNoob / tuần</small>
                  <select
                    value={plan.weeklyLessons}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        weeklyLessons: Number(e.target.value),
                      })
                    }
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} bài / tuần
                      </option>
                    ))}
                  </select>
                </label>

                <label className="stack field">
                  <small>Luật Dừng Lỗ chống cay cú</small>
                  <select
                    value={plan.stopLossLimit}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        stopLossLimit: Number(e.target.value) as 0 | 2 | 3,
                      })
                    }
                  >
                    <option value={2}>Nhắc nghỉ sau 2 ván thua liền</option>
                    <option value={3}>Nhắc nghỉ sau 3 ván thua liền</option>
                    <option value={0}>Tắt cảnh báo Dừng Lỗ</option>
                  </select>
                </label>
              </div>

              <div className="toggleList">
                <label className="row checkRow">
                  <span>Bật chu kỳ phản xạ Woodpecker</span>
                  <input
                    type="checkbox"
                    checked={plan.includeWoodpecker}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        includeWoodpecker: e.target.checked,
                      })
                    }
                  />
                </label>
                <label className="row checkRow">
                  <span>Thêm buổi thực chiến Cờ tàn (2 buổi/tuần)</span>
                  <input
                    type="checkbox"
                    checked={plan.includeEndgame}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        includeEndgame: e.target.checked,
                      })
                    }
                  />
                </label>
                <label className="row checkRow">
                  <span>Thêm ván mẫu Đại kiện tướng hằng tuần</span>
                  <input
                    type="checkbox"
                    checked={plan.includeClassics}
                    onChange={(e) =>
                      setPlan({
                        ...plan,
                        preset: 'custom',
                        includeClassics: e.target.checked,
                      })
                    }
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="stack">
            <div className="stack field">
              <b>Chọn 1 mảng yếu nhất để tập trung trước</b>
              <div className="focusGrid">
                {(Object.keys(FOCUS_AREAS) as FocusAreaId[]).map((fid) => {
                  const f = FOCUS_AREAS[fid]
                  const active = plan.focusArea === fid
                  return (
                    <button
                      type="button"
                      key={fid}
                      className="focusChoice"
                      aria-pressed={active}
                      onClick={() => setPlan({ ...plan, focusArea: fid })}
                    >
                      <div className="grow">
                        <b>{f.name}</b>
                        <small>{f.shortDesc}</small>
                      </div>
                      {active && <Check size={17} />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="panel stack">
              <b>Nền tảng chơi & luyện</b>
              <div className="tabs split">
                {(
                  [
                    ['lichess', 'Lichess'],
                    ['chesscom', 'Chess.com'],
                    ['both', 'Cả hai'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    type="button"
                    key={k}
                    className={preferredTrainer === k ? 'active' : ''}
                    onClick={() => setPreferredTrainer(k)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <label className="row duolingoCard">
                <div className="grow">
                  <b>Thêm Duolingo Chess vào kế hoạch</b>
                  <small>Tự tick sau khi học trên app Duolingo.</small>
                </div>
                <input
                  type="checkbox"
                  checked={plan.includeDuolingo}
                  onChange={(e) =>
                    setPlan({ ...plan, includeDuolingo: e.target.checked })
                  }
                />
              </label>

              <label className="row">
                <span>Giờ luyện quen thuộc</span>
                <input
                  type="time"
                  className="timeInput"
                  value={plan.anchorTime}
                  onChange={(e) =>
                    setPlan({ ...plan, anchorTime: e.target.value })
                  }
                />
              </label>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="stack">
            <div className="panel stack summaryCard">
              <div className="row">
                <b>
                  <Sparkles size={17} /> Tóm tắt
                </b>
                <span className="pill accent">{activePresetSpec.name}</span>
              </div>
              <ul className="plainList">
                <li>
                  <b>{7 - plan.restDays.length} buổi/tuần</b> · Nghỉ:{' '}
                  <b>
                    {plan.restDays.length
                      ? plan.restDays.map((d) => WEEKDAY_SHORT[d]).join(', ')
                      : 'Không'}
                  </b>{' '}
                  · {plan.anchorTime}
                </li>
                <li>
                  <b>{plan.weeklySlowGames} ván chậm/tuần</b> (≥{' '}
                  {plan.minTimeControlLabel}) · Chiến thuật{' '}
                  <b>{plan.tacticsMinutes}p</b> · Tầm nhìn{' '}
                  <b>{plan.visionDaysPerWeek} buổi</b> · Học{' '}
                  <b>{plan.weeklyLessons} bài</b>
                  {plan.includeDuolingo ? ' · Duolingo Chess' : ''}
                </li>
                <li>
                  Trọng tâm: <b>{FOCUS_AREAS[plan.focusArea].name}</b>
                </li>
              </ul>
            </div>

            <div className="panel stack honestyBox">
              <b>
                <UserCheck size={17} /> Lưu ý cách tick tiến độ
              </b>
              <div className="twoCols">
                <div className="modeBox auto">
                  <span className="pill good">Tự động</span>
                  <small>
                    Ván đấu & Elo từ Lichess/Chess.com; bài học & FSRS trong
                    ChessNoob.
                  </small>
                </div>
                <div className="modeBox manual">
                  <span className="pill warn">Tự tick</span>
                  <small>
                    Tầm nhìn, chiến thuật ngoài app, hậu kiểm
                    {plan.includeDuolingo ? ', Duolingo Chess' : ''}.
                  </small>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="row actions">
          {step === 1 ? (
            onBackFromStep1 ? (
              <button
                type="button"
                className="bare"
                onClick={onBackFromStep1}
              >
                <ArrowLeft size={17} /> Quay lại
              </button>
            ) : (
              <span />
            )
          ) : (
            <button
              type="button"
              className="bare"
              onClick={() => go(step - 1)}
            >
              <ArrowLeft size={17} /> Quay lại
            </button>
          )}
          <button className="primary">
            {step === 4 ? (
              <>
                <CheckCircle2 size={18} />{' '}
                {mode === 'onboarding'
                  ? 'Mở Cuốn sổ Kế hoạch'
                  : 'Lưu kế hoạch'}
              </>
            ) : (
              <>
                Tiếp tục <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </form>

      {inspectPreset && (
        <Pop
          title={'Gói kế hoạch: ' + inspectPreset.name}
          close={() => setInspectPreset(null)}
        >
          <div className="stack">
            <div className="inline wrap">
              <span className="pill accent">{inspectPreset.durationLabel}</span>
              <span className="pill">{inspectPreset.weeklyHoursLabel}</span>
            </div>
            <p>
              <b>Phù hợp với ai?</b> {inspectPreset.whoFor}
            </p>
            <p>
              <b>Vì sao hiệu quả?</b> {inspectPreset.whyItWorks}
            </p>
            <div className="stack">
              <b>Cấu trúc 1 tuần gồm những gì:</b>
              <ul className="plainList">
                {inspectPreset.weeklyOutline.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
            <div className="readingCallout">
              <b>Lời khuyên HLV</b>
              <p>{inspectPreset.coachTip}</p>
            </div>
            <button
              type="button"
              className="primary"
              onClick={() => {
                selectPreset(inspectPreset.id)
                setInspectPreset(null)
              }}
            >
              Chọn gói {inspectPreset.name}
            </button>
          </div>
        </Pop>
      )}
    </div>
  )
}

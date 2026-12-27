import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { FocusChoices, PresetChoices } from './PlanChoices'
import { PlanSummary } from './PlanSummary'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChartNoAxesColumnIncreasing,
  ChessKnight,
  ChessPawn,
  Clock3,
  LockKeyhole,
  UserRound,
  Link2,
  Loader2,
  RefreshCw,
  CalendarDays,
} from 'lucide-react'
import type { Progress } from '@models/progress.types'
import type {
  EloSourceKey,
  PlanPresetId,
  TrainingPlan,
} from '@models/plan.types'
import { type PresetGuide } from '@content/plan/guides'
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
  toolbar?: ReactNode
  onBackFromStep1?: () => void
  onFinish: (startTour: boolean) => void
}

export function PlanWizard({
  initial,
  mode,
  toolbar,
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

  const [expanded, expand] = useState(initial.plan.preset === 'custom')
  const form = useRef<HTMLFormElement>(null)
  useLayoutEffect(() => {
    const el = form.current
    const dialog = el?.closest('.dialog')
    if (dialog) dialog.scrollTop = 0
    else window.scrollTo(0, 0)
    el?.querySelector<HTMLElement>('.wizardTitle')?.focus({
      preventScroll: true,
    })
  }, [step])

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
    expand(id === 'custom')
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
    const chosenPrimary: EloSourceKey = ratingsToSave[primarySource]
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
        startedAt:
          mode === 'edit' && d.plan.startedAt ? d.plan.startedAt : today,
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

  const onboarding = mode === 'onboarding'
  const steps = [
    [
      'Hồ sơ',
      'Hồ sơ & tài khoản cờ',
      'Bạn có thể thêm tên, Elo và tài khoản cờ ngay bây giờ hoặc để sau.',
    ],
    [
      'Mức độ',
      'Chọn mức độ kế hoạch',
      'Chọn nhịp luyện phù hợp với thời gian bạn có mỗi ngày.',
    ],
    [
      'Trọng tâm',
      onboarding
        ? 'Trọng tâm ' + plan.focusWeeks + ' tuần đầu'
        : 'Trọng tâm luyện tập',
      'Chọn một kỹ năng bạn muốn cải thiện nhất trong thời gian tới.',
    ],
    [
      'Xác nhận',
      onboarding ? 'Xác nhận kế hoạch' : 'Xác nhận thay đổi',
      'Xem lại lịch luyện và các mục tiêu trước khi lưu.',
    ],
  ]
  const [, heading, description] = steps[step - 1]
  const Heading = onboarding ? 'h1' : 'h3'

  return (
    <div
      className={'planner ' + (onboarding ? 'planWizard' : 'planWizardModal')}
      data-step={step}
    >
      <div className="wizardRail">
        {onboarding && (
          <div className="railTop">
            <div className="signature">
              <img alt="" src={import.meta.env.BASE_URL + 'seal.svg'} />
              ChessNoob
            </div>
            <div className="wizardTools">{toolbar}</div>
          </div>
        )}
        <div className="stepNav">
          {onboarding && <h2>Thiết lập kế hoạch</h2>}
          <ol className="wizardSteps" aria-label="Tiến trình thiết lập">
            {steps.map(([label], i) => (
              <li
                key={label}
                aria-current={step === i + 1 ? 'step' : undefined}
                className={i + 1 < step ? 'complete' : ''}
              >
                <button
                  type="button"
                  onClick={() => go(i + 1)}
                  disabled={i + 1 >= step}
                >
                  <span>{i + 1 < step ? <Check size={17} /> : i + 1}</span>
                  {label}
                </button>
              </li>
            ))}
          </ol>
        </div>
        {onboarding && (
          <div className="credit">
            Được làm bởi <strong>Hoàng The Elegant</strong>.
          </div>
        )}
      </div>
      <div className="wizardPage">
        <form
          ref={form}
          key={step}
          className={
            'wizardForm popIn ' + (stepDir > 0 ? 'fromNext' : 'fromPrev')
          }
          onSubmit={(e) => {
            e.preventDefault()
            if (step === 4) saveAll(onboarding)
            else go(step + 1)
          }}
        >
          <div className="wizardHeading">
            {onboarding && <span className="overline">Bước 0{step} / 04</span>}
            <Heading className="wizardTitle" tabIndex={-1}>
              {heading}
            </Heading>
            <p>{description}</p>
          </div>
          {step === 1 && (
            <div className="wizardFields">
              <div className="profileFields">
                <label className="stack field">
                  <b>Tên hiển thị</b>
                  <span className="inputWrap">
                    <UserRound size={19} />
                    <input
                      autoComplete="nickname"
                      placeholder="Tên hoặc biệt danh"
                      value={displayName}
                      maxLength={28}
                      onChange={(e) => setDisplayName(e.target.value)}
                    />
                  </span>
                </label>
                <label className="stack field">
                  <b>Elo hiện tại</b>
                  <span className="inputWrap">
                    <ChartNoAxesColumnIncreasing size={19} />
                    <input
                      type="number"
                      inputMode="numeric"
                      min={200}
                      max={3200}
                      placeholder="Ví dụ 1350"
                      value={manualElo}
                      onChange={(e) => setManualElo(e.target.value)}
                    />
                  </span>
                </label>
              </div>
              <div className="accountBox">
                <div className="accountIntro">
                  <div className="row wrap">
                    <b>
                      <Link2 size={19} />
                      Liên kết tài khoản
                    </b>
                    <span>Tùy chọn</span>
                  </div>
                  <small>
                    Nhập một hoặc cả hai tài khoản để tự cập nhật Elo và đếm ván
                    chậm.
                  </small>
                </div>
                <div className="twoCols">
                  <label className="stack field">
                    <b>
                      <ChessKnight size={17} /> Lichess
                    </b>
                    <span className="inputWrap">
                      <span aria-hidden="true">@</span>
                      <input
                        placeholder="Tên Lichess"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={lichess}
                        onChange={(e) => setLichess(e.target.value)}
                      />
                    </span>
                  </label>
                  <label className="stack field">
                    <b>
                      <ChessPawn size={17} /> Chess.com
                    </b>
                    <span className="inputWrap">
                      <span aria-hidden="true">@</span>
                      <input
                        placeholder="Tên Chess.com"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={chesscom}
                        onChange={(e) => setChesscom(e.target.value)}
                      />
                    </span>
                  </label>
                </div>
                <div className="row syncRow">
                  <small>
                    <LockKeyhole size={14} /> Không cần mật khẩu
                  </small>
                  <button
                    type="button"
                    className="syncElo"
                    disabled={checking || (!lichess.trim() && !chesscom.trim())}
                    onClick={checkAccounts}
                  >
                    {checking ? (
                      <>
                        <Loader2 size={16} className="spin" />
                        Đang kiểm tra…
                      </>
                    ) : (
                      <>
                        <RefreshCw size={16} />
                        Lấy Elo hiện tại
                      </>
                    )}
                  </button>
                </div>
                {checkMsg && (
                  <div role="status" className={'syncHint ' + checkMsg.kind}>
                    {checkMsg.text}
                  </div>
                )}
                {availableRatingKeys.some((key) => key !== 'manual') && (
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
            </div>
          )}

          {step === 2 && (
            <div className="stack intensityOptions">
              <PresetChoices
                plan={plan}
                choose={selectPreset}
                inspect={setInspectPreset}
                expanded={expanded}
                expand={expand}
              />
              <div id="weekly-options" hidden={!expanded}>
                <div className="stack customPanel">
                  <div className="row">
                    <b>
                      <CalendarDays size={17} /> Lịch luyện tập
                    </b>
                    <small>{7 - plan.restDays.length} buổi/tuần</small>
                  </div>
                  <div className="stack field">
                    <small>
                      Chọn ngày nghỉ, nên dành ít nhất một ngày mỗi tuần để
                      nghỉ.
                    </small>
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
            </div>
          )}

          {step === 3 && (
            <div className="focusFields">
              <FocusChoices
                value={plan.focusArea}
                choose={(focusArea) => setPlan({ ...plan, focusArea })}
              />
              <div className="trainerSettings">
                <div className="trainer">
                  <b>Nền tảng luyện tập</b>
                  <div
                    className="tabs split"
                    role="group"
                    aria-label="Nền tảng luyện tập"
                  >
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
                        aria-pressed={preferredTrainer === k}
                        className={preferredTrainer === k ? 'active' : ''}
                        onClick={() => setPreferredTrainer(k)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="timeField">
                  <b>
                    <Clock3 size={16} /> Giờ luyện
                  </b>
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
              <label className="row checkRow duoRow">
                <span>
                  Thêm Duolingo Chess{' '}
                  <small>Tự đánh dấu sau khi học trên Duolingo.</small>
                </span>
                <input
                  type="checkbox"
                  checked={plan.includeDuolingo}
                  onChange={(e) =>
                    setPlan({ ...plan, includeDuolingo: e.target.checked })
                  }
                />
              </label>
            </div>
          )}

          {step === 4 && <PlanSummary plan={plan} go={go} />}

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
                  {mode === 'onboarding' ? 'Mở sổ kế hoạch' : 'Lưu kế hoạch'}
                </>
              ) : (
                <>
                  Tiếp tục <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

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
            <p>{inspectPreset.summary}</p>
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

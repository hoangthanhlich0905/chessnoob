import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  Award,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  ExternalLink,
  Eye,
  Flame,
  Loader2,
  NotebookPen,
  Plus,
  ChartNoAxesCombined,
  Timer,
  RefreshCw,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { Bar, Pop, useP, useTs } from '@shared/ui'
import { Help } from '../welcome/Help'
import { edit, read } from '@engine/storage.db'
import { day } from '@engine/fsrs.engine'
import {
  applyRatingsToProgress,
  getEloSummary,
  syncLinkedPlatforms,
} from '@engine/platforms.service'
import {
  getDailyChecklist,
  getWeeklyCoachReport,
  type DailyChecklistItem,
} from '@engine/plan.engine'
import { CONCEPT_GUIDES, FOCUS_AREAS, PLAN_PRESETS } from '@content/plan/guides'
import type { SyncedGame } from '@models/plan.types'
import { FocusArt } from './PlanChoices'
import { PlanWizard } from './PlanWizard'
import {
  ConceptModal,
  EloChartModal,
  FocusAreaModal,
  GameReviewModal,
  TaskGuideModal,
  VisionProgressModal,
} from './PlanModals'

function fmtSyncAge(ts?: number) {
  if (!ts) return 'Chưa đồng bộ'
  const mins = Math.floor((Date.now() - ts) / 60000)
  if (mins < 1) return 'Vừa xong'
  if (mins < 60) return `${mins} phút trước`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs} giờ trước`
  return `${Math.floor(hrs / 24)} ngày trước`
}

export default function PlanPage() {
  const p = useP()
  const ts = useTs()
  const today = day()

  const [syncing, setSyncing] = useState(false)
  const [syncNotice, setSyncNotice] = useState('')
  const [showWizard, setShowWizard] = useState(false)
  const [activeTask, setActiveTask] = useState<DailyChecklistItem | null>(null)
  const [reviewGame, setReviewGame] = useState<SyncedGame | 'manual' | null>(
    null,
  )
  const [showEloModal, setShowEloModal] = useState(false)
  const [showVisionModal, setShowVisionModal] = useState(false)
  const [showFocusModal, setShowFocusModal] = useState(false)
  const [concept, setConcept] = useState<keyof typeof CONCEPT_GUIDES | null>(
    null,
  )

  const dailyView = getDailyChecklist(p, ts, today)
  const report = getWeeklyCoachReport(p, ts, today)
  const elo = getEloSummary(p)
  const focus = FOCUS_AREAS[p.plan.focusArea] ?? FOCUS_AREAS.safety
  const presetSpec =
    PLAN_PRESETS.find((x) => x.id === p.plan.preset) ?? PLAN_PRESETS[1]
  const hasAccounts = Boolean(p.accounts.lichess || p.accounts.chesscom)

  async function runSync(force = false) {
    if (syncing) return
    const current = read()
    if (!current.accounts.lichess && !current.accounts.chesscom) return
    setSyncing(true)
    if (force) setSyncNotice('')
    try {
      const outcome = await syncLinkedPlatforms(current, force)
      if (!outcome.skipped) {
        await edit((d) => {
          d.accounts.lastSyncedAt = Date.now()
          d.accounts.lastSyncStatus = outcome.status
          applyRatingsToProgress(d, outcome.ratings, day())
          d.recentGames = outcome.games
        })
        if (force) {
          setSyncNotice(
            outcome.status.message ||
              (outcome.ok
                ? 'Đã đồng bộ Elo và lịch sử ván đấu mới nhất.'
                : 'Không thể đồng bộ lúc này.'),
          )
        }
      }
    } finally {
      setSyncing(false)
    }
  }

  // Auto-sync gently on mount (throttled to every 3 minutes)
  useEffect(() => {
    if (navigator.onLine && hasAccounts) {
      runSync(false)
    }
  }, [p.accounts.lichess, p.accounts.chesscom])

  async function toggleBusyDay() {
    await edit((d) => {
      if (d.plan.busyDays.includes(today)) {
        d.plan.busyDays = d.plan.busyDays.filter((x) => x !== today)
      } else {
        d.plan.busyDays.push(today)
      }
    })
  }

  async function handleQuickCheck(item: DailyChecklistItem) {
    // Tasks that benefit from logging numbers or 3-step review open their guide/recorder directly
    if (item.kind === 'game_review') {
      setReviewGame(report.unreviewedLosses[0] ?? 'manual')
      return
    }
    if (
      !item.done &&
      (item.kind === 'vision' ||
        item.kind === 'woodpecker' ||
        item.kind === 'tactics_calc' ||
        item.kind === 'defensive_tactics')
    ) {
      setActiveTask(item)
      return
    }
    // Simple 1-tap toggle for other manual items (or uncheck already-done manual items)
    await edit((d) => {
      if (!d.planLogs[today]) d.planLogs[today] = {}
      if (item.log?.done) {
        delete d.planLogs[today][item.id]
      } else {
        d.planLogs[today][item.id] = {
          done: true,
          mode: 'manual',
          completedAt: Date.now(),
        }
      }
    })
  }

  const pctToday = dailyView.totalCount
    ? Math.round((100 * dailyView.completedCount) / dailyView.totalCount)
    : 100

  const dateLabel = new Date(today + 'T12:00:00').toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const isRest = dailyView.isRestDay && !dailyView.isBusyDay
  const otherSources = elo.allSources.filter((s) => s.source !== elo.source)

  return (
    <div className="planLayout stack">
      {/* Gentle banner for returning users who haven't set up their plan yet */}
      {!p.plan.configured && (
        <section className="panel planSetupBanner">
          <NotebookPen size={24} />
          <div className="grow">
            <h2>Thiết lập kế hoạch tăng Elo</h2>
            <p>Liên kết Lichess / Chess.com và chọn nhịp luyện phù hợp.</p>
          </div>
          <button
            type="button"
            className="primary"
            onClick={() => setShowWizard(true)}
          >
            Thiết lập ngay <ChevronRight size={16} />
          </button>
        </section>
      )}

      <div className="planBodyGrid">
        <div className="stack journalMain">
          <section className="panel checklistCard">
            <div className="dayCover" data-guide="checklist">
              <div className="overline">{dateLabel}</div>
              <h2 className="withHelp">
                Hôm nay <Help topic="checklist" />
              </h2>
              <div className="dayDetails inline wrap">
                <span>
                  {p.plan.preset === 'custom'
                    ? 'Lịch cá nhân'
                    : presetSpec.name}
                </span>
                {p.plan.anchorTime && (
                  <span>
                    <Clock3 size={15} />
                    {p.plan.anchorTime}
                  </span>
                )}
                {dailyView.totalCount > 0 && (
                  <span>
                    <Timer size={16} />
                    {dailyView.totalMinutes} phút
                  </span>
                )}
              </div>
              <div className="inline dayActions">
                <button
                  type="button"
                  className="editPlanBtn"
                  onClick={() => setShowWizard(true)}
                >
                  <SlidersHorizontal size={16} /> Chỉnh kế hoạch
                </button>
                <button
                  type="button"
                  className="busyBtn"
                  aria-pressed={dailyView.isBusyDay}
                  title="Bật hoặc tắt lịch rút gọn cho ngày bận"
                  onClick={toggleBusyDay}
                >
                  <Zap size={16} />{' '}
                  {dailyView.isBusyDay ? 'Tắt ngày bận' : 'Ngày bận'}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="focusBanner"
              onClick={() => setShowFocusModal(true)}
            >
              <FocusArt id={focus.id} />
              <span className="grow">
                <small>Trọng tâm hiện tại</small>
                <b>{focus.name}</b>
              </span>
              <ChevronRight size={18} />
            </button>

            {dailyView.totalCount > 0 && (
              <div className="dayProgress">
                <div className="row">
                  <h3>Buổi luyện</h3>
                  <small aria-live="polite">
                    <b>
                      {dailyView.completedCount}/{dailyView.totalCount}
                    </b>{' '}
                    hoàn thành
                  </small>
                </div>
                <Bar value={pctToday} />
              </div>
            )}
            {isRest ? (
              <div className="restDayBox">
                <img
                  src={import.meta.env.BASE_URL + 'prints/tea.webp'}
                  alt=""
                />
                <h3>Ngày nghỉ cờ</h3>
                <p>
                  Nghỉ ngơi để đôi mắt và tâm trí sẵn sàng cho buổi luyện tiếp
                  theo.
                </p>
                <div className="inline wrap">
                  <button
                    type="button"
                    className="primary compactBtn"
                    onClick={toggleBusyDay}
                  >
                    Học nhẹ 10 phút
                  </button>
                  <Link className="btn compactBtn" to="/path">
                    Mở Lộ trình
                  </Link>
                </div>
              </div>
            ) : (
              <div className="checklistList">
                {dailyView.items.map((item) => (
                  <div
                    key={item.id}
                    className={'taskItem ' + (item.done ? 'isDone' : '')}
                  >
                    <button
                      type="button"
                      aria-pressed={item.done}
                      className={'taskCheck ' + (item.done ? 'checked' : '')}
                      aria-label={
                        item.done
                          ? `Bỏ đánh dấu ${item.title}`
                          : `Đánh dấu hoàn thành ${item.title}`
                      }
                      onClick={() => handleQuickCheck(item)}
                    >
                      {item.done && <Check size={15} strokeWidth={3} />}
                    </button>

                    <button
                      type="button"
                      className="taskMain"
                      onClick={() => setActiveTask(item)}
                    >
                      <div className="taskTopRow">
                        <b className="taskTitle">{item.title}</b>
                        <span className="taskTime">
                          <Clock3 size={12} /> {item.minutes} phút
                        </span>
                      </div>
                      <small className="taskSub">{item.subtitle}</small>
                      <div className="inline wrap taskTags">
                        <span
                          className={
                            'miniTag ' +
                            (item.tracking === 'auto' ? 'auto' : 'manual')
                          }
                        >
                          {item.tracking === 'auto' ? 'Tự động' : 'Tự tick'}
                        </span>
                        <span className="miniTag">
                          {item.category === 'deep' ? 'Luyện sâu' : 'Giữ nhịp'}
                        </span>
                        {item.doneDetail && (
                          <span className="miniTag doneNote">
                            ✓ {item.doneDetail}
                          </span>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      className="bare taskGuideTrigger"
                      aria-label={'Xem hướng dẫn ' + item.title}
                      onClick={() => setActiveTask(item)}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent Games & Post-Game Review Coach */}
          <section className="panel stack gamesCard">
            <div className="row wrap gamesHeading">
              <div className="stack tight">
                <h3>Lịch sử & hậu kiểm</h3>
                <small>
                  Tuần này:{' '}
                  <b>
                    {report.slowGamesThisWeek}/{p.plan.weeklySlowGames}
                  </b>{' '}
                  ván chậm (≥ {p.plan.minTimeControlLabel})
                  {report.blitzGamesThisWeek > 0 &&
                    ` · ${report.blitzGamesThisWeek} ván Blitz/Bullet`}
                </small>
              </div>
              <button
                type="button"
                className="btn compactBtn"
                onClick={() => setReviewGame('manual')}
              >
                <Plus size={15} /> Hậu kiểm tay
              </button>
            </div>

            {report.blitzAlert && (
              <div className="syncHint warn">
                <AlertTriangle size={15} /> Tuần này đánh{' '}
                {report.blitzGamesThisWeek} ván Blitz — ưu tiên ván ≥{' '}
                {p.plan.minTimeControlLabel} để tăng Elo ổn định.
              </div>
            )}

            {report.unreviewedLosses.length > 0 && (
              <div className="stack unreviewedBox">
                <small className="overline">
                  Ván thua gần đây chưa hậu kiểm
                </small>
                {report.unreviewedLosses.slice(0, 2).map((g) => (
                  <div key={g.id} className="lossPromptCard stack">
                    <div className="row">
                      <b>
                        {g.side === 'white' ? 'Trắng' : 'Đen'} vs @{g.opponent}
                      </b>
                      <span className="pill">
                        {g.timeControl} · {g.movesCount} nước
                      </span>
                    </div>
                    {g.opening && <small>{g.opening}</small>}
                    <div className="inline wrap">
                      <button
                        type="button"
                        className="primary compactBtn"
                        onClick={() => setReviewGame(g)}
                      >
                        Hậu kiểm 5 phút
                      </button>
                      <a
                        className="btn compactBtn"
                        href={g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Mở ván <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {p.recentGames.length > 0 ? (
              <div className="recentGamesList">
                {p.recentGames.slice(0, 5).map((g) => {
                  const reviewed = p.gameReviews.some((r) => r.gameId === g.id)
                  return (
                    <div key={g.id} className="gameRow">
                      <span className={'resDot ' + g.result}>
                        {g.result === 'win'
                          ? 'T'
                          : g.result === 'loss'
                            ? 'B'
                            : 'H'}
                      </span>
                      <div className="grow">
                        <div className="inline">
                          <b>@{g.opponent}</b>
                          <small>
                            {g.timeControl} ·{' '}
                            {g.platform === 'lichess' ? 'Lichess' : 'Chess.com'}
                          </small>
                        </div>
                        <small>
                          {g.opening || g.day}
                          {g.clockFlag === 'too_fast' ? ' · Đi vội' : ''}
                          {g.clockFlag === 'time_trouble' ? ' · Cháy giờ' : ''}
                        </small>
                      </div>
                      {g.result === 'loss' && !reviewed ? (
                        <button
                          type="button"
                          className="bare reviewTinyBtn"
                          onClick={() => setReviewGame(g)}
                        >
                          Soi lỗi
                        </button>
                      ) : reviewed ? (
                        <span className="miniTag doneNote">Đã soi</span>
                      ) : (
                        <a
                          href={g.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Mở ván đấu"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="emptyGames stack">
                <small>
                  {hasAccounts
                    ? 'Chưa có ván nào trong 14 ngày gần đây. Đánh xong bấm "Đồng bộ".'
                    : 'Chưa liên kết tài khoản. Bạn có thể liên kết ở mục “Chỉnh kế hoạch” hoặc chọn “Hậu kiểm tay”.'}
                </small>
              </div>
            )}
          </section>
        </div>
        <div className="stack journalSide">
          {/* Smart Alerts (Stop-Loss / Clock Audit / Weak Opening / Blitz Hygiene) */}
          {report.stopLossTriggered && (
            <div className="panel stack alertCard danger">
              <div className="row">
                <div className="inline">
                  <ShieldAlert size={20} />
                  <b>Dừng đánh — Chống Tilt</b>
                </div>
                <button
                  type="button"
                  className="bare"
                  onClick={() => setConcept('stop_loss')}
                >
                  <CircleHelp size={16} />
                </button>
              </div>
              <p>
                Bạn vừa thua{' '}
                <b>{report.consecutiveLossesToday} ván liên tiếp</b> hôm nay.
                Dừng bấm ván mới — soi lại 1 ván thua rồi nghỉ.
              </p>
            </div>
          )}

          {report.clockAlert && (
            <div className="panel stack alertCard warn">
              <div className="row">
                <div className="inline">
                  <Clock3 size={18} />
                  <b>Đồng hồ trận đấu</b>
                </div>
                <button
                  type="button"
                  className="bare"
                  onClick={() => setConcept('clock_audit')}
                >
                  <CircleHelp size={16} />
                </button>
              </div>
              <p>{report.clockAlert.message}</p>
              <Link className="btn" to="/track/mental-os?unit=mental-os-clock">
                Mở bài Quản lý đồng hồ <ChevronRight size={16} />
              </Link>
            </div>
          )}

          {report.weakOpening && (
            <div className="panel stack alertCard info">
              <b>Khai cuộc mất nhiều điểm nhất</b>
              <p>
                <b>{report.weakOpening.name}</b> ({report.weakOpening.wins}T ·{' '}
                {report.weakOpening.draws}H ·{' '}
                <b>{report.weakOpening.losses}B</b>
                ). Soi đúng nước đầu tiên rời sách.
              </p>
              <Link className="btn" to="/openings">
                Mở Kho khai cuộc <ChevronRight size={16} />
              </Link>
            </div>
          )}

          <div className="panel stack eloCard" data-guide="elo">
            <div className="row">
              <div className="inline">
                <TrendingUp className="statIcon" size={20} />
                <h3>Tiến bộ Elo</h3>
                <Help topic="elo" />
              </div>
              <div className="inline">
                {hasAccounts && (
                  <button
                    type="button"
                    className="bare syncBtn"
                    disabled={syncing}
                    onClick={() => runSync(true)}
                  >
                    {syncing ? (
                      <Loader2 size={15} className="spin" />
                    ) : (
                      <RefreshCw size={15} />
                    )}
                    Đồng bộ
                  </button>
                )}
                <button
                  type="button"
                  className="bare"
                  aria-label="Giải thích cách đọc bộ đếm Elo"
                  onClick={() => setConcept('elo_counter')}
                >
                  <ChartNoAxesCombined size={18} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="eloHeroMain"
              onClick={() => setShowEloModal(true)}
            >
              <div className="grow">
                {elo.current !== undefined ? (
                  <>
                    <div className="eloHeadline">
                      <span className="eloCurrent">{elo.current}</span>
                      <span
                        className={
                          'eloDeltaBig ' +
                          (elo.delta > 0
                            ? 'up'
                            : elo.delta < 0
                              ? 'down'
                              : 'flat')
                        }
                      >
                        {elo.delta >= 0 ? '+' : ''}
                        {elo.delta} Elo
                      </span>
                    </div>
                    <small>
                      {elo.label} · Mốc {elo.baseline} (
                      {elo.baselineDate?.split('-').reverse().join('/')})
                    </small>
                  </>
                ) : (
                  <>
                    <b>Thêm mốc Elo</b>
                    <small>
                      Nhập Elo hoặc liên kết Lichess, Chess.com để theo dõi tiến
                      bộ.
                    </small>
                  </>
                )}
              </div>
              <ChevronRight size={18} />
            </button>

            {(otherSources.length > 0 || hasAccounts) && (
              <div className="inline wrap eloBadges">
                {otherSources.map((s) => (
                  <span key={s.source} className="pill">
                    {s.label}: <b>{s.current}</b> (
                    {s.delta >= 0 ? `+${s.delta}` : s.delta})
                  </span>
                ))}
                {hasAccounts && (
                  <small className="syncTime">
                    {fmtSyncAge(p.accounts.lastSyncedAt)}
                  </small>
                )}
              </div>
            )}

            {(syncNotice || p.accounts.lastSyncStatus?.message) && (
              <div className="syncHint warn">
                <span>{syncNotice || p.accounts.lastSyncStatus?.message}</span>
                <button
                  type="button"
                  className="bare"
                  onClick={() => setShowEloModal(true)}
                >
                  Nhập Elo tay
                </button>
              </div>
            )}
          </div>

          {/* 7-Day Week Strip + Vision PB + Top Leaks */}
          <section className="panel stack weekSummaryCard">
            <div className="row">
              <div className="inline">
                <CalendarDays size={18} color="var(--primary)" />
                <h3>Nhịp tuần này</h3>
              </div>
              <button
                type="button"
                className="bare"
                aria-label="Tìm hiểu về ngày bận"
                onClick={() => setConcept('busy_day')}
              >
                <CircleHelp size={16} />
              </button>
            </div>
            <div className="weekStrip">
              {report.weekDays.map((d) => (
                <div
                  key={d.date}
                  className={
                    'weekCell ' + d.status + (d.isToday ? ' isToday' : '')
                  }
                >
                  <span>{d.label}</span>
                  <i>
                    {d.status === 'done' || d.status === 'busy' ? (
                      <Check size={14} />
                    ) : d.status === 'rest' ? (
                      'Nghỉ'
                    ) : d.status === 'partial' ? (
                      '•'
                    ) : (
                      d.date.slice(-2)
                    )}
                  </i>
                </div>
              ))}
            </div>
          </section>
          <div className="panel stack metricsCard">
            <div className="row">
              <h3>Kỷ luật tuần này</h3>
              <button
                type="button"
                className="bare"
                aria-label="Giải thích các chỉ số tuần"
                onClick={() => setConcept('three_metrics')}
              >
                <CircleHelp size={16} />
              </button>
            </div>
            <div className="metricRow">
              <div className="row">
                <small>Ngày đạt kế hoạch</small>
                <b>{report.metrics.trainingDaysPct}%</b>
              </div>
              <Bar value={report.metrics.trainingDaysPct} />
            </div>
            <div className="metricRow">
              <div className="row">
                <small>Ván thua đã hậu kiểm</small>
                <b>{report.metrics.gamesReviewedPct}%</b>
              </div>
              <Bar value={report.metrics.gamesReviewedPct} />
            </div>
            <div className="metricRow">
              <div className="row">
                <small>Buổi luyện sâu</small>
                <b>{report.metrics.deepWorkDays}/3</b>
              </div>
              <Bar
                value={Math.min(100, (report.metrics.deepWorkDays / 3) * 100)}
              />
            </div>
            {report.metrics.trainingDaysStatus === 'overload' &&
              dailyView.weekday >= 3 && (
                <div className="syncHint warn">
                  <span>
                    Đạt dưới 50% tuần này — cân nhắc hạ xuống gói nhẹ hơn cho
                    bền.
                  </span>
                </div>
              )}
          </div>

          <section className="panel stack trainingInsights">
            <button
              type="button"
              className="visionSummaryBtn"
              onClick={() => setShowVisionModal(true)}
            >
              <Eye size={18} color="var(--primary)" />
              <div className="grow">
                <b>Luyện Tầm nhìn · Cấp {p.plan.visionLevel}</b>
                <small>
                  {report.vision.bestPer30s !== undefined
                    ? `Kỷ lục: ${report.vision.bestPer30s}/30s (${report.vision.levelTierLabel}) · ${report.vision.totalLogs} buổi`
                    : 'Xem 3 cấp độ & lịch sử điểm'}
                </small>
              </div>
              {report.vision.readyToLevelUp ? (
                <span className="pill accent">Lên Cấp 2!</span>
              ) : (
                <ChevronRight size={17} />
              )}
            </button>

            {/* Leak Radar */}
            {report.topLeaks.length > 0 && (
              <div className="stack leakBox">
                <div className="row">
                  <b>
                    <Flame size={16} color="var(--signal)" /> Lỗi lặp lại nhiều
                    nhất
                  </b>
                  <small>Từ Sổ Hậu kiểm</small>
                </div>
                {report.topLeaks.map((lk) => (
                  <Link
                    key={lk.tag}
                    className="weeklyTopic"
                    to={`/track/${lk.trackId}?unit=${lk.unitId}`}
                  >
                    <div className="meter">
                      <div style={{ width: lk.percent + '%' }} />
                    </div>
                    <span>
                      {lk.tag} · {lk.count} lần ({lk.percent}%) → Học vá lỗi
                    </span>
                  </Link>
                ))}
                {report.suggestedFocus && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      edit((d) => {
                        d.plan.focusArea = report.suggestedFocus!
                        d.plan.focusStartedAt = day()
                      })
                    }
                  >
                    <Award size={16} /> Đổi Trọng tâm sang:{' '}
                    {FOCUS_AREAS[report.suggestedFocus].name}
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Modals */}
      {showWizard && (
        <Pop
          title="Thiết lập & chỉnh sửa Kế hoạch"
          close={() => setShowWizard(false)}
        >
          <PlanWizard
            initial={p}
            mode="edit"
            onFinish={() => setShowWizard(false)}
          />
        </Pop>
      )}
      {activeTask && (
        <TaskGuideModal
          item={activeTask}
          p={p}
          dateStr={today}
          onClose={() => setActiveTask(null)}
          onOpenGameReview={() =>
            setReviewGame(report.unreviewedLosses[0] ?? 'manual')
          }
        />
      )}
      {reviewGame && (
        <GameReviewModal
          game={reviewGame === 'manual' ? undefined : reviewGame}
          dateStr={today}
          onClose={() => setReviewGame(null)}
        />
      )}
      {showEloModal && (
        <EloChartModal p={p} onClose={() => setShowEloModal(false)} />
      )}
      {showVisionModal && (
        <VisionProgressModal p={p} onClose={() => setShowVisionModal(false)} />
      )}
      {showFocusModal && (
        <FocusAreaModal p={p} onClose={() => setShowFocusModal(false)} />
      )}
      {concept && (
        <ConceptModal conceptKey={concept} onClose={() => setConcept(null)} />
      )}
    </div>
  )
}

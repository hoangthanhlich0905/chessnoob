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
  RefreshCw,
  ShieldAlert,
  Sliders,
  Sparkles,
  Target,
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
import {
  CONCEPT_GUIDES,
  FOCUS_AREAS,
  PLAN_PRESETS,
} from '@content/plan/guides'
import type { SyncedGame } from '@models/plan.types'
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

  return (
    <div className="planLayout stack">
      {/* Gentle banner for returning users who haven't set up their plan yet */}
      {!p.plan.configured && (
        <section className="panel planSetupBanner">
          <div className="grow">
            <h2>Thiết lập kế hoạch tăng Elo</h2>
            <p>Liên kết Lichess / Chess.com và chọn nhịp luyện phù hợp.</p>
          </div>
          <button
            type="button"
            className="primary"
            onClick={() => setShowWizard(true)}
          >
            <NotebookPen size={18} /> Thiết lập ngay
          </button>
        </section>
      )}

      {/* TOP HERO: Elo Delta Counter + 3 Discipline Metrics */}
      <section className="planHeroGrid">
        <div className="panel stack eloCard" data-guide="elo">
          <div className="row">
            <div className="inline">
              <span className="overline">Tiến bộ Elo</span>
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
                <CircleHelp size={16} />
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
                    <span
                      className={
                        'eloDeltaBig ' +
                        (elo.delta > 0 ? 'up' : elo.delta < 0 ? 'down' : 'flat')
                      }
                    >
                      {elo.delta >= 0 ? `+${elo.delta}` : elo.delta} Elo
                    </span>
                    <span className="eloNowPill">
                      {elo.label}: <b>{elo.current}</b>
                    </span>
                  </div>
                  <small>
                    Từ mốc {elo.baseline} ({elo.baselineDate})
                  </small>
                </>
              ) : (
                <>
                  <div className="eloHeadline">
                    <span className="eloDeltaBig flat">Chưa có mốc Elo</span>
                  </div>
                  <small>Bấm để nhập Elo hoặc liên kết Lichess / Chess.com</small>
                </>
              )}
            </div>
            <TrendingUp size={24} className="eloIcon" />
          </button>

          {elo.allSources.length > 0 && (
            <div className="inline wrap eloBadges">
              {elo.allSources.map((s) => (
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

        {/* 3 Weekly Discipline Metrics (GM Studer) */}
        <div className="panel stack metricsCard">
          <div className="row">
            <b>Kỷ luật tuần này</b>
            <button
              type="button"
              className="bare"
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
            <Bar value={Math.min(100, (report.metrics.deepWorkDays / 3) * 100)} />
          </div>
          {report.metrics.trainingDaysStatus === 'overload' &&
            dailyView.weekday >= 3 && (
              <div className="syncHint warn">
                <span>
                  Đạt dưới 50% tuần này — cân nhắc hạ xuống gói nhẹ hơn cho bền.
                </span>
              </div>
            )}
        </div>
      </section>

      {/* MAIN TWO COLUMNS: Left Checklist Notebook · Right Games & Coach Insights */}
      <div className="planBodyGrid">
        {/* LEFT: DAILY CHECKLIST NOTEBOOK */}
        <section className="panel stack checklistCard" data-guide="checklist">
          <div className="row wrap">
            <div className="stack tight">
              <div className="inline">
                <NotebookPen size={20} color="var(--signal)" />
                <h2 className="withHelp">
                  Hôm nay
                  <Help topic="checklist" />
                </h2>
              </div>
              <small>
                {presetSpec.name} · {p.plan.anchorTime}
                {dailyView.totalCount > 0 &&
                  ` · ${dailyView.completedCount}/${dailyView.totalCount} mục (~${dailyView.totalMinutes}p)`}
              </small>
            </div>
            <div className="inline wrap">
              <button
                type="button"
                className={
                  'btn compactBtn ' + (dailyView.isBusyDay ? 'activeBtn' : '')
                }
                title="Rút gọn kế hoạch hôm nay về 10–15 phút"
                onClick={toggleBusyDay}
              >
                <Zap size={15} />{' '}
                {dailyView.isBusyDay ? 'Ngày bận' : 'Ngày bận (10p)'}
              </button>
              <button
                type="button"
                className="btn compactBtn"
                onClick={() => setShowWizard(true)}
              >
                <Sliders size={15} /> Chỉnh kế hoạch
              </button>
            </div>
          </div>

          {/* Clickable Focus Area Pill */}
          <button
            type="button"
            className="focusBanner"
            onClick={() => setShowFocusModal(true)}
          >
            <Target size={18} color="var(--signal)" />
            <div className="grow">
              <small>Trọng tâm hiện tại</small>
              <b>{focus.name}</b>
            </div>
            <ChevronRight size={18} />
          </button>

          {dailyView.totalCount > 0 && <Bar value={pctToday} />}

          {/* Rest Day State */}
          {dailyView.isRestDay && !dailyView.isBusyDay ? (
            <div className="restDayBox stack">
              <Sparkles size={28} color="var(--signal)" />
              <h3>Ngày nghỉ cờ</h3>
              <p>Nghỉ trọn 1 ngày để giữ phong độ và tránh quá tải.</p>
              <div className="inline wrap">
                <button
                  type="button"
                  className="btn"
                  onClick={toggleBusyDay}
                >
                  Học nhẹ 10 phút
                </button>
                <Link className="btn" to="/path">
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
                          <Clock3 size={12} /> {item.minutes}p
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
                          {item.category === 'deep'
                            ? 'Luyện sâu'
                            : 'Giữ nhịp'}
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
                      <span>Hướng dẫn</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
          )}
        </section>

        {/* RIGHT: GAMES SYNC, SMART COACH ALERTS & WEEKLY OVERVIEW */}
        <div className="stack">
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
                Bạn vừa thua <b>{report.consecutiveLossesToday} ván liên tiếp</b>{' '}
                hôm nay. Dừng bấm ván mới — soi lại 1 ván thua rồi nghỉ.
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
                {report.weakOpening.draws}H · <b>{report.weakOpening.losses}B</b>
                ). Soi đúng nước đầu tiên rời sách.
              </p>
              <Link className="btn" to="/openings">
                Mở Kho khai cuộc <ChevronRight size={16} />
              </Link>
            </div>
          )}

          {/* Recent Games & Post-Game Review Coach */}
          <section className="panel stack gamesCard">
            <div className="row">
              <div className="stack tight">
                <h3>Lịch sử ván đấu & Hậu kiểm</h3>
                <small>
                  Tuần này: <b>{report.slowGamesThisWeek}/{p.plan.weeklySlowGames}</b>{' '}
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
                + Hậu kiểm tay
              </button>
            </div>

            {report.blitzAlert && (
              <div className="syncHint warn">
                <AlertTriangle size={15} /> Tuần này đánh {report.blitzGamesThisWeek} ván
                Blitz — ưu tiên ván ≥ {p.plan.minTimeControlLabel} để tăng Elo ổn định.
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
                        {g.result === 'win' ? 'T' : g.result === 'loss' ? 'B' : 'H'}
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
                    : 'Chưa liên kết tài khoản. Nhập trong "Chỉnh kế hoạch" hoặc dùng "+ Hậu kiểm tay".'}
                </small>
              </div>
            )}
          </section>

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

            {/* Vision PB Shortcut */}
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
        <Pop title="Thiết lập & chỉnh sửa Kế hoạch" close={() => setShowWizard(false)}>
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

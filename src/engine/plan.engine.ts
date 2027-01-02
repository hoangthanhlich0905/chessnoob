import type { Progress } from '@models/progress.types'
import type { Track } from '@models/track.types'
import type {
  FocusAreaId,
  PlanPresetId,
  PlanTaskKind,
  PlanTaskLog,
  SyncedGame,
  TrainingPlan,
} from '@models/plan.types'
import {
  FOCUS_AREAS,
  PLAN_PRESETS,
  REVIEW_ERROR_TAGS,
  TASK_GUIDES,
} from '@content/plan/guides'
import { day, due } from './fsrs.engine'
import { sources, reviewableIds } from './catalog'
import { missing } from './unlock.engine'
import { estimateCoachingStage } from './platforms.service'

/** Day of week index: 0 = Mon (T2) .. 6 = Sun (CN) */
export function weekdayIndex(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number)
  const jsDay = new Date(y, m - 1, d).getDay()
  return (jsDay + 6) % 7
}

export const WEEKDAY_SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const

export function buildPlanFromPreset(
  presetId: PlanPresetId,
  stage: 'foundation' | 'intermediate' | 'advanced' = 'intermediate',
  today = day(),
  includeDuolingo = false,
): TrainingPlan {
  const spec = PLAN_PRESETS.find((x) => x.id === presetId) ?? PLAN_PRESETS[1]
  const base = structuredClone(spec.base)
  // Quietly tune coaching stage parameters without labeling lessons with Elo
  if (stage === 'foundation') {
    base.focusArea = 'safety'
    if (presetId === 'standard' || presetId === 'accelerated') {
      base.minTimeControlSec = Math.max(base.minTimeControlSec, 900)
      base.minTimeControlLabel = '15+10'
    }
  } else if (stage === 'intermediate') {
    if (presetId === 'standard') base.focusArea = 'tactics'
  } else if (stage === 'advanced') {
    if (presetId === 'standard' || presetId === 'accelerated') {
      base.focusArea = 'calculation'
      base.includeEndgame = true
      base.includeClassics = true
    }
  }
  return {
    ...base,
    configured: true,
    startedAt: today,
    focusStartedAt: today,
    includeDuolingo,
    busyDays: [],
  }
}

export interface DailyChecklistItem {
  id: PlanTaskKind
  kind: PlanTaskKind
  title: string
  subtitle: string
  minutes: number
  category: 'deep' | 'steady'
  tracking: 'auto' | 'manual'
  done: boolean
  doneDetail?: string
  progressText?: string
  internalTo?: string
  internalLabel?: string
  log?: PlanTaskLog
}

export interface DailyPlanView {
  date: string
  weekday: number
  isRestDay: boolean
  isBusyDay: boolean
  items: DailyChecklistItem[]
  completedCount: number
  totalCount: number
  totalMinutes: number
  completedMinutes: number
}

function pickNextLesson(
  p: Progress,
  ts: Track[],
  preferredTrackId?: string,
): { lessonId: string; title: string; trackName: string } | undefined {
  const ss = sources(ts).filter((s) => !s.track.side)
  const pending = ss.filter(
    (s) => !p.mastery[s.lesson.id] && !missing(p, ts, s.track, s.unit).length,
  )
  const match =
    (preferredTrackId
      ? pending.find((s) => s.track.id === preferredTrackId)
      : undefined) ??
    pending[0] ??
    ss[0]
  if (!match) return undefined
  return {
    lessonId: match.lesson.id,
    title: match.lesson.title,
    trackName: match.track.name,
  }
}

export function isQualifyingSlowGame(g: SyncedGame, minSec: number): boolean {
  if (g.perf === 'bullet') return false
  if (g.initialSec > 0) return g.initialSec >= minSec
  return g.perf === 'rapid' || g.perf === 'classical'
}

/** Spread k sessions evenly across the active (non-rest) days of the week */
function activeScheduleDays(restDays: number[], count: number): Set<number> {
  const active = [0, 1, 2, 3, 4, 5, 6].filter((d) => !restDays.includes(d))
  if (!active.length || count <= 0) return new Set()
  if (count >= active.length) return new Set(active)
  const picked = new Set<number>()
  for (let i = 0; i < count; i++) {
    const idx = Math.floor((i * active.length) / count)
    picked.add(active[idx])
  }
  return picked
}

export function getDailyChecklist(
  p: Progress,
  ts: Track[],
  dateStr = day(),
): DailyPlanView {
  const plan = p.plan
  const wd = weekdayIndex(dateStr)
  const isRestDay = plan.restDays.includes(wd)
  const isBusyDay = plan.busyDays.includes(dateStr)
  const dayLogs = p.planLogs[dateStr] ?? {}
  const dayActivity = p.days[dateStr] ?? { xp: 0, lessons: 0, reviews: 0 }
  const todaySlowGames = p.recentGames.filter(
    (g) => g.day === dateStr && isQualifyingSlowGame(g, plan.minTimeControlSec),
  )
  const todayLosses = todaySlowGames.filter((g) => g.result === 'loss')
  const todayReviews = p.gameReviews.filter((r) => r.date === dateStr)
  const unreviewedRecentLoss = p.recentGames.find(
    (g) =>
      g.result === 'loss' &&
      isQualifyingSlowGame(g, plan.minTimeControlSec) &&
      Date.now() - g.playedAt <= 7 * 86400000 &&
      !p.gameReviews.some((r) => r.gameId === g.id),
  )
  const focus = FOCUS_AREAS[plan.focusArea] ?? FOCUS_AREAS.safety
  const nextLesson = pickNextLesson(p, ts, focus.trackId)
  const dueCount = due(p, reviewableIds(ts)).length
  const stage = estimateCoachingStage(p)

  const items: DailyChecklistItem[] = []

  // Helper to format saved log metadata
  const formatLogMeta = (log?: PlanTaskLog): string | undefined => {
    if (!log?.done) return undefined
    const parts: string[] = []
    if (typeof log.score === 'number') {
      if (log.unit === 'sec' && log.durationSec) {
        parts.push(`${log.score} điểm / ${log.durationSec} giây`)
      } else if (log.durationSec) {
        parts.push(
          `${log.score} · ${Math.max(1, Math.round(log.durationSec / 60))} phút`,
        )
      } else {
        parts.push(`${log.score}`)
      }
    } else if (log.durationSec) {
      parts.push(
        log.unit === 'sec'
          ? `${log.durationSec} giây`
          : `${Math.max(1, Math.round(log.durationSec / 60))} phút`,
      )
    }
    return parts.join(' · ') || 'Đã hoàn thành'
  }

  if (isBusyDay) {
    // Minimum Viable Day (10-15p): keeps streak & spacing alive without burnout
    const fsrsDone =
      dayActivity.reviews > 0 ||
      Boolean(dayLogs.opening_fsrs?.done) ||
      (dueCount === 0 && dayActivity.lessons > 0)
    items.push({
      id: 'opening_fsrs',
      kind: 'opening_fsrs',
      title: dueCount > 0 ? `Ôn nhanh ${Math.min(dueCount, 8)} bài FSRS` : 'Ôn khai cuộc & giữ nhịp',
      subtitle: 'Phiên ngày bận · 5 phút giữ trí nhớ không đứt mạch',
      minutes: 5,
      category: 'steady',
      tracking: 'auto',
      done: fsrsDone,
      doneDetail: fsrsDone ? `Đã ôn ${Math.max(1, dayActivity.reviews)} lượt` : undefined,
      internalTo: dueCount > 0 ? '/review' : '/openings',
      internalLabel: dueCount > 0 ? 'Mở Ôn tập' : 'Mở Khai cuộc',
      log: dayLogs.opening_fsrs,
    })

    const tacLog = dayLogs.tactics_calc
    items.push({
      id: 'tactics_calc',
      kind: 'tactics_calc',
      title: 'Giải nhanh 5–8 thế chiến thuật',
      subtitle: '10 phút giữ mắt cờ sắc · Lichess Streak / Puzzles',
      minutes: 10,
      category: 'deep',
      tracking: 'manual',
      done: Boolean(tacLog?.done),
      doneDetail: formatLogMeta(tacLog),
      log: tacLog,
    })

    if (plan.includeDuolingo) {
      const duoLog = dayLogs.duolingo
      items.push({
        id: 'duolingo',
        kind: 'duolingo',
        title: 'Duolingo Chess (1 bài giữ nhịp)',
        subtitle: '5 phút khởi động nhẹ · tự tick sau khi xong',
        minutes: 5,
        category: 'steady',
        tracking: 'manual',
        done: Boolean(duoLog?.done),
        doneDetail: formatLogMeta(duoLog),
        log: duoLog,
      })
    }
  } else if (!isRestDay) {
    // 1. Slow games (on scheduled game days)
    const gameDays = activeScheduleDays(
      plan.restDays,
      Math.min(7 - plan.restDays.length, Math.max(1, Math.ceil(plan.weeklySlowGames / Math.max(1, plan.dailySlowGames)))),
    )
    if (gameDays.has(wd) || todaySlowGames.length > 0) {
      const targetToday = Math.max(1, plan.dailySlowGames)
      const manualDone = Boolean(dayLogs.slow_games?.done)
      const autoDone = todaySlowGames.length >= targetToday
      const hasAccounts = Boolean(p.accounts.lichess || p.accounts.chesscom)
      items.push({
        id: 'slow_games',
        kind: 'slow_games',
        title: `Chơi ${targetToday} ván chậm (≥ ${plan.minTimeControlLabel})`,
        subtitle: hasAccounts
          ? `Tự đồng bộ từ tài khoản · Hôm nay: ${todaySlowGames.length}/${targetToday} ván`
          : `Đánh tập trung trên Lichess/Chess.com · tự tick khi xong`,
        minutes: targetToday * Math.max(20, Math.round((plan.minTimeControlSec / 60) * 1.6)),
        category: 'deep',
        tracking: hasAccounts ? 'auto' : 'manual',
        done: autoDone || manualDone,
        doneDetail: autoDone
          ? `Đã đồng bộ ${todaySlowGames.length} ván đạt chuẩn`
          : manualDone
            ? formatLogMeta(dayLogs.slow_games)
            : undefined,
        progressText: `${todaySlowGames.length}/${targetToday}`,
        log: dayLogs.slow_games,
      })
    }

    // 2. Post-game loss review (always shown when a slow game day or unreviewed loss exists)
    if (gameDays.has(wd) || todayLosses.length > 0 || unreviewedRecentLoss) {
      const revDone = todayReviews.length > 0 || Boolean(dayLogs.game_review?.done)
      items.push({
        id: 'game_review',
        kind: 'game_review',
        title: 'Hậu kiểm ván thua (3 bước · 5 phút)',
        subtitle: unreviewedRecentLoss
          ? `Có ván thua vs ${unreviewedRecentLoss.opponent} (${unreviewedRecentLoss.timeControl}) chờ xem lại`
          : 'Tự soi không máy → đối chiếu lỗi lớn nhất → rút 1 bài học',
        minutes: 8,
        category: 'deep',
        tracking: 'manual',
        done: revDone,
        doneDetail:
          todayReviews.length > 0
            ? `Đã hậu kiểm ${todayReviews.length} ván hôm nay`
            : formatLogMeta(dayLogs.game_review),
        log: dayLogs.game_review,
      })
    }

    // 3. Tactics / Calculation / Woodpecker / Defensive rotation
    const activeList = [0, 1, 2, 3, 4, 5, 6].filter((d) => !plan.restDays.includes(d))
    const activePos = Math.max(0, activeList.indexOf(wd))
    let tacKind: PlanTaskKind = 'tactics_calc'
    if (plan.focusArea === 'safety' && activePos % 2 === 1) {
      tacKind = 'defensive_tactics'
    } else if (plan.includeWoodpecker && activePos % 2 === 1) {
      tacKind = 'woodpecker'
    } else if (stage === 'foundation' && activePos % 3 === 2) {
      tacKind = 'defensive_tactics'
    }
    const tacLog = dayLogs[tacKind]
    const tacSpec = TASK_GUIDES[tacKind]
    items.push({
      id: tacKind,
      kind: tacKind,
      title: `${tacSpec.title} (${plan.tacticsMinutes}p)`,
      subtitle:
        tacKind === 'woodpecker'
          ? `Chu kỳ ${p.woodpecker.cycle} · ${p.woodpecker.solvedInCycle}/${p.woodpecker.totalPuzzles} thế`
          : tacKind === 'defensive_tactics'
            ? 'Tìm nước cứu nguy & tránh biếu quân (Lichess Defensive)'
            : stage === 'advanced'
              ? '3–5 thế khó · tính hết nhánh trong đầu rồi mới chạm quân'
              : 'Lichess Puzzle Streak · tính hết nước đáp trước khi đi',
      minutes: plan.tacticsMinutes,
      category: 'deep',
      tracking: 'manual',
      done: Boolean(tacLog?.done),
      doneDetail: formatLogMeta(tacLog),
      log: tacLog,
    })

    // 4. ChessNoob Core Lesson (scheduled weeklyLessons days/week)
    const lessonDays = activeScheduleDays(plan.restDays, plan.weeklyLessons)
    if (lessonDays.has(wd) || dayActivity.lessons > 0) {
      const done = dayActivity.lessons > 0 || Boolean(dayLogs.chessnoob_lesson?.done)
      items.push({
        id: 'chessnoob_lesson',
        kind: 'chessnoob_lesson',
        title: nextLesson
          ? `Học bài: ${nextLesson.title}`
          : 'Học 1 bài trong Lộ trình ChessNoob',
        subtitle: nextLesson
          ? `${nextLesson.trackName} · Trọng tâm: ${focus.name}`
          : `Bám sát trọng tâm: ${focus.name}`,
        minutes: 10,
        category: 'deep',
        tracking: 'auto',
        done,
        doneDetail:
          dayActivity.lessons > 0
            ? `Đã hoàn thành ${dayActivity.lessons} bài hôm nay`
            : formatLogMeta(dayLogs.chessnoob_lesson),
        internalTo: nextLesson ? '/lesson/' + nextLesson.lessonId : '/path',
        internalLabel: 'Mở bài học',
        log: dayLogs.chessnoob_lesson,
      })
    }

    // 5. FSRS & Openings daily review (light steady habit)
    const fsrsDone =
      dayActivity.reviews > 0 ||
      Boolean(dayLogs.opening_fsrs?.done) ||
      (dueCount === 0 && dayActivity.lessons > 0)
    items.push({
      id: 'opening_fsrs',
      kind: 'opening_fsrs',
      title:
        dueCount > 0
          ? `Ôn tập FSRS (${dueCount} bài đến hạn)`
          : 'Khai cuộc trực quan (5–10p)',
      subtitle:
        dueCount > 0
          ? 'Ôn gọn bài sắp quên trong tab Ôn tập'
          : 'Học 1 biến mới hoặc luyện thuộc trong Kho khai cuộc',
      minutes: 8,
      category: 'steady',
      tracking: 'auto',
      done: fsrsDone,
      doneDetail:
        dayActivity.reviews > 0
          ? `Đã ôn ${dayActivity.reviews} lượt`
          : fsrsDone
            ? 'Đã hoàn thành hôm nay'
            : undefined,
      internalTo: dueCount > 0 ? '/review' : '/openings',
      internalLabel: dueCount > 0 ? 'Vào Ôn tập' : 'Mở Khai cuộc',
      log: dayLogs.opening_fsrs,
    })

    // 6. Board Vision (scheduled visionDaysPerWeek)
    const visionDays = activeScheduleDays(plan.restDays, plan.visionDaysPerWeek)
    if (visionDays.has(wd) || Boolean(dayLogs.vision?.done)) {
      const vLog = dayLogs.vision
      const lvlTag =
        plan.visionLevel === 1
          ? 'Cấp 1 · Tọa độ 30s (Lichess / Chess.com)'
          : plan.visionLevel === 2
            ? 'Cấp 2 · Màu ô, đường chéo & nước Mã'
            : 'Cấp 3 · Tái hiện & Tính biến mù'
      items.push({
        id: 'vision',
        kind: 'vision',
        title: `Luyện tầm nhìn bàn cờ (Cấp ${plan.visionLevel})`,
        subtitle: `${lvlTag} · tick xong ghi điểm & thời gian`,
        minutes: 5,
        category: 'steady',
        tracking: 'manual',
        done: Boolean(vLog?.done),
        doneDetail: formatLogMeta(vLog),
        internalTo:
          plan.visionLevel === 3
            ? '/track/calculation'
            : undefined,
        internalLabel:
          plan.visionLevel === 3 ? 'Mở Tính biến' : undefined,
        log: vLog,
      })
    }

    // 7. Endgame Sparring (2 days/week when enabled)
    if (plan.includeEndgame) {
      const endDays = activeScheduleDays(plan.restDays, 2)
      if (endDays.has(wd)) {
        const endLog = dayLogs.endgame_sparring
        items.push({
          id: 'endgame_sparring',
          kind: 'endgame_sparring',
          title: 'Thực chiến Cờ tàn / Sparring',
          subtitle: '1 thế tàn Tốt hoặc tàn Xe với Stockfish / Lichess Practice',
          minutes: 10,
          category: 'deep',
          tracking: 'manual',
          done: Boolean(endLog?.done),
          doneDetail: formatLogMeta(endLog),
          internalTo: '/track/endgames',
          internalLabel: 'Mở Cờ tàn',
          log: endLog,
        })
      }
    }

    // 8. Classic Master Game (1-2 days/week when enabled)
    if (plan.includeClassics) {
      const classicDays = activeScheduleDays(
        plan.restDays,
        plan.preset === 'bootcamp' || plan.preset === 'accelerated' ? 2 : 1,
      )
      // Offset to the last active day of the week for classics
      const lastActive = activeList[activeList.length - 1]
      if (wd === lastActive || (classicDays.size > 1 && classicDays.has(wd))) {
        const cLog = dayLogs.classic_game
        items.push({
          id: 'classic_game',
          kind: 'classic_game',
          title: 'Đoán nước 1 ván mẫu kinh điển',
          subtitle: 'Học cách Đại kiện tướng lên kế hoạch và chuyển thế',
          minutes: 12,
          category: 'deep',
          tracking: 'manual',
          done: Boolean(cLog?.done),
          doneDetail: formatLogMeta(cLog),
          internalTo: '/track/master-games',
          internalLabel: 'Mở Ván mẫu',
          log: cLog,
        })
      }
    }

    // 9. Optional Duolingo Chess checkbox
    if (plan.includeDuolingo) {
      const dLog = dayLogs.duolingo
      items.push({
        id: 'duolingo',
        kind: 'duolingo',
        title: 'Duolingo Chess (Giữ nhịp nhẹ)',
        subtitle: '5–10 phút trên app Duolingo · tự tick thủ công sau khi xong',
        minutes: 8,
        category: 'steady',
        tracking: 'manual',
        done: Boolean(dLog?.done),
        doneDetail: formatLogMeta(dLog),
        log: dLog,
      })
    }
  }

  const completedCount = items.filter((x) => x.done).length
  const totalMinutes = items.reduce((sum, x) => sum + x.minutes, 0)
  const completedMinutes = items
    .filter((x) => x.done)
    .reduce((sum, x) => sum + x.minutes, 0)

  return {
    date: dateStr,
    weekday: wd,
    isRestDay,
    isBusyDay,
    items,
    completedCount,
    totalCount: items.length,
    totalMinutes,
    completedMinutes,
  }
}

export interface WeeklyCoachReport {
  weekDays: {
    date: string
    label: string
    isToday: boolean
    status: 'done' | 'partial' | 'busy' | 'rest' | 'missed' | 'upcoming'
  }[]
  slowGamesToday: number
  slowGamesThisWeek: number
  blitzGamesThisWeek: number
  blitzAlert: boolean
  consecutiveLossesToday: number
  stopLossTriggered: boolean
  unreviewedLosses: SyncedGame[]
  clockAlert?: {
    kind: 'too_fast' | 'time_trouble'
    count: number
    message: string
  }
  weakOpening?: {
    name: string
    wins: number
    draws: number
    losses: number
    total: number
  }
  topLeaks: {
    tag: string
    count: number
    percent: number
    focusArea: FocusAreaId
    trackId: string
    unitId: string
  }[]
  suggestedFocus?: FocusAreaId
  metrics: {
    trainingDaysPct: number
    trainingDaysStatus: 'great' | 'ok' | 'overload'
    gamesReviewedPct: number
    deepWorkDays: number
  }
  vision: {
    totalLogs: number
    bestPer30s?: number
    latestPer30s?: number
    levelTierLabel?: string
    readyToLevelUp: boolean
  }
}

export function getWeeklyCoachReport(
  p: Progress,
  ts: Track[],
  today = day(),
): WeeklyCoachReport {
  const nowDate = new Date(
    Number(today.slice(0, 4)),
    Number(today.slice(5, 7)) - 1,
    Number(today.slice(8, 10)),
  )
  const todayWd = weekdayIndex(today)
  const weekStart = day(nowDate, -todayWd)
  const weekDays: WeeklyCoachReport['weekDays'] = []
  let plannedActivePassed = 0
  let completedActivePassed = 0
  let deepWorkDays = 0

  for (let i = 0; i < 7; i++) {
    const dStr = day(nowDate, i - todayWd)
    const isToday = dStr === today
    const isFuture = dStr > today
    const view = getDailyChecklist(p, ts, dStr)
    const hasDeepDone = view.items.some((x) => x.category === 'deep' && x.done)
    if (!isFuture && hasDeepDone) deepWorkDays++

    let status: WeeklyCoachReport['weekDays'][number]['status']
    if (view.isRestDay && !view.isBusyDay) {
      status = 'rest'
    } else if (isFuture) {
      status = 'upcoming'
    } else {
      plannedActivePassed++
      if (view.totalCount > 0 && view.completedCount >= Math.ceil(view.totalCount * 0.7)) {
        status = view.isBusyDay ? 'busy' : 'done'
        completedActivePassed++
      } else if (view.completedCount > 0) {
        status = 'partial'
        if (isToday) {
          // Today still in progress
        }
      } else {
        status = isToday ? 'upcoming' : 'missed'
      }
    }
    weekDays.push({
      date: dStr,
      label: WEEKDAY_SHORT[i],
      isToday,
      status,
    })
  }

  // Filter games in current week (Mon..today)
  const weekGames = p.recentGames.filter((g) => g.day >= weekStart)
  const slowWeek = weekGames.filter((g) =>
    isQualifyingSlowGame(g, p.plan.minTimeControlSec),
  )
  const slowToday = slowWeek.filter((g) => g.day === today)
  const blitzWeek = weekGames.filter(
    (g) => g.perf === 'blitz' || g.perf === 'bullet',
  )
  const blitzAlert =
    blitzWeek.length >= 6 &&
    blitzWeek.length > Math.max(4, slowWeek.length * 2)

  // Consecutive rated losses today (newest first in recentGames)
  const todayRated = p.recentGames.filter((g) => g.day === today && g.rated)
  let consecutiveLossesToday = 0
  for (const g of todayRated) {
    if (g.result === 'loss') consecutiveLossesToday++
    else break
  }
  const stopLossTriggered =
    p.plan.stopLossLimit > 0 && consecutiveLossesToday >= p.plan.stopLossLimit

  // Unreviewed recent slow losses (last 10 days)
  const cutoff10 = day(nowDate, -10)
  const reviewedIds = new Set(p.gameReviews.map((r) => r.gameId))
  const unreviewedLosses = p.recentGames
    .filter(
      (g) =>
        g.day >= cutoff10 &&
        g.result === 'loss' &&
        isQualifyingSlowGame(g, p.plan.minTimeControlSec) &&
        !reviewedIds.has(g.id),
    )
    .slice(0, 5)

  // Clock Audit over last 15 slow games
  const last15Slow = p.recentGames
    .filter((g) => isQualifyingSlowGame(g, p.plan.minTimeControlSec))
    .slice(0, 15)
  const tooFastCount = last15Slow.filter((g) => g.clockFlag === 'too_fast').length
  const timeTroubleCount = last15Slow.filter(
    (g) => g.clockFlag === 'time_trouble',
  ).length
  let clockAlert: WeeklyCoachReport['clockAlert']
  if (tooFastCount >= 2) {
    clockAlert = {
      kind: 'too_fast',
      count: tooFastCount,
      message: `Có ${tooFastCount}/${last15Slow.length} ván chậm bạn thua khi đồng hồ vẫn dư >50% giờ — hãy chậm lại 20–30 giây ở các nước ngoặt!`,
    }
  } else if (timeTroubleCount >= 2) {
    clockAlert = {
      kind: 'time_trouble',
      count: timeTroubleCount,
      message: `Có ${timeTroubleCount}/${last15Slow.length} ván chậm bạn tụt dưới 10% giờ trước nước 25 — cần tránh do dự quá lâu ở đầu ván.`,
    }
  }

  // Opening vulnerability over last 30 games
  const openingMap = new Map<
    string,
    { name: string; wins: number; draws: number; losses: number }
  >()
  for (const g of p.recentGames.slice(0, 30)) {
    if (!g.opening) continue
    const baseName = g.opening.split(':')[0].trim()
    const row = openingMap.get(baseName) ?? {
      name: baseName,
      wins: 0,
      draws: 0,
      losses: 0,
    }
    if (g.result === 'win') row.wins++
    else if (g.result === 'draw') row.draws++
    else row.losses++
    openingMap.set(baseName, row)
  }
  const weakOpeningCandidate = Array.from(openingMap.values())
    .map((x) => ({ ...x, total: x.wins + x.draws + x.losses }))
    .filter((x) => x.losses >= 2 && x.losses > x.wins)
    .sort((a, b) => b.losses - a.losses || a.wins - b.wins)[0]

  // Leak Radar from gameReviews (last 15) + legacy mistakes (last 30 days)
  const cutoff30 = day(nowDate, -30)
  const tagCounts: Record<string, number> = {}
  for (const r of p.gameReviews.slice(0, 15)) {
    for (const tag of r.tags) tagCounts[tag] = (tagCounts[tag] || 0) + 1
  }
  for (const m of p.mistakes) {
    if (m.id.startsWith('rev:')) continue
    if (m.day >= cutoff30) {
      const normalized =
        m.tag === 'Cháy giờ'
          ? 'Cháy giờ / Đi quá nhanh'
          : m.tag === 'Mất bình tĩnh'
            ? 'Vội / Mất bình tĩnh'
            : m.tag === 'Thua tàn cuộc'
              ? 'Rơi tàn cuộc'
              : m.tag === 'Khai cuộc Trắng' || m.tag === 'Khai cuộc Đen'
                ? 'Rời sách khai cuộc'
                : m.tag
      tagCounts[normalized] = (tagCounts[normalized] || 0) + 1
    }
  }
  const totalTagged = Object.values(tagCounts).reduce((a, b) => a + b, 0)
  const topLeaks = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag, count]) => {
      const spec =
        REVIEW_ERROR_TAGS.find((x) => x.tag === tag) ?? REVIEW_ERROR_TAGS[0]
      return {
        tag,
        count,
        percent: totalTagged ? Math.round((100 * count) / totalTagged) : 0,
        focusArea: spec.focusArea,
        trackId: spec.trackId,
        unitId: spec.unitId,
      }
    })
  const suggestedFocus =
    topLeaks[0] &&
    topLeaks[0].count >= 2 &&
    topLeaks[0].focusArea !== p.plan.focusArea
      ? topLeaks[0].focusArea
      : undefined

  // 3 Core Metrics (GM Noël Studer)
  const denomDays = Math.max(1, plannedActivePassed)
  const trainingDaysPct = Math.round((100 * completedActivePassed) / denomDays)
  const trainingDaysStatus: 'great' | 'ok' | 'overload' =
    trainingDaysPct >= 75 ? 'great' : trainingDaysPct >= 50 ? 'ok' : 'overload'

  const recent14Losses = p.recentGames.filter(
    (g) =>
      g.day >= day(nowDate, -14) &&
      g.result === 'loss' &&
      isQualifyingSlowGame(g, p.plan.minTimeControlSec),
  )
  const reviewedRecent14 = recent14Losses.filter((g) => reviewedIds.has(g.id))
  const gamesReviewedPct = recent14Losses.length
    ? Math.round((100 * reviewedRecent14.length) / recent14Losses.length)
    : p.gameReviews.some((r) => r.date >= day(nowDate, -14))
      ? 100
      : 0

  // Vision stats (normalized to 30 seconds for level 1)
  const level1Logs = p.visionLogs.filter((v) => v.level === 1 && v.durationSec > 0)
  const normScores = level1Logs.map((v) =>
    Math.round((v.score * 30) / Math.max(5, v.durationSec)),
  )
  const bestPer30s = normScores.length ? Math.max(...normScores) : undefined
  const latestPer30s = normScores.length ? normScores[normScores.length - 1] : undefined
  const levelTierLabel =
    bestPer30s === undefined
      ? undefined
      : bestPer30s < 15
        ? 'Mới làm quen'
        : bestPer30s < 25
          ? 'Ổn định'
          : bestPer30s < 35
            ? 'Nhanh'
            : 'Phản xạ cao thủ'
  const readyToLevelUp =
    p.plan.visionLevel === 1 &&
    normScores.filter((s) => s >= 25).length >= 3

  return {
    weekDays,
    slowGamesToday: slowToday.length,
    slowGamesThisWeek: slowWeek.length,
    blitzGamesThisWeek: blitzWeek.length,
    blitzAlert,
    consecutiveLossesToday,
    stopLossTriggered,
    unreviewedLosses,
    clockAlert,
    weakOpening: weakOpeningCandidate,
    topLeaks,
    suggestedFocus,
    metrics: {
      trainingDaysPct,
      trainingDaysStatus,
      gamesReviewedPct,
      deepWorkDays,
    },
    vision: {
      totalLogs: p.visionLogs.length,
      bestPer30s,
      latestPer30s,
      levelTierLabel,
      readyToLevelUp,
    },
  }
}

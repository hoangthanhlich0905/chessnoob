import { boards, sets, aims, goals, accents } from '@content/preferences'
import type { Progress, FS } from '@models/progress.types'
import type {
  EloTracker,
  LinkedAccounts,
  TrainingPlan,
  WoodpeckerState,
} from '@models/plan.types'
import { ID_REDIRECT_MAP as redirects } from '@content/id-migrations'
import { day } from './fsrs.engine'

export function defaultAccounts(): LinkedAccounts {
  return {
    lichess: '',
    chesscom: '',
    primarySource: 'lichess_rapid',
    preferredTrainer: 'lichess',
  }
}

export function defaultElo(): EloTracker {
  return {
    baselineBySource: {},
    currentBySource: {},
    snapshots: [],
  }
}

export function defaultPlan(today = day()): TrainingPlan {
  return {
    configured: false,
    preset: 'standard',
    startedAt: today,
    dailyMinutes: 50,
    daysPerWeek: 6,
    restDays: [6], // Chủ nhật nghỉ mặc định
    anchorTime: '20:30',
    minTimeControlSec: 900,
    minTimeControlLabel: '15+10',
    weeklySlowGames: 5,
    dailySlowGames: 1,
    weeklyLessons: 3,
    tacticsMinutes: 15,
    visionDaysPerWeek: 3,
    visionLevel: 1,
    includeWoodpecker: true,
    includeEndgame: true,
    includeClassics: true,
    includeDuolingo: false,
    stopLossLimit: 2,
    focusArea: 'safety',
    focusStartedAt: today,
    focusWeeks: 2,
    busyDays: [],
  }
}

export function defaultWoodpecker(today = day()): WoodpeckerState {
  return {
    active: false,
    setName: 'Bộ chiến thuật nền (Lichess Themes)',
    totalPuzzles: 100,
    cycle: 1,
    solvedInCycle: 0,
    cycleStartedAt: today,
    history: [],
  }
}

export function fresh(): Progress {
  const today = day()
  return {
    schemaVersion: 4,
    mastery: {},
    seenGuides: [],
    basics: [],
    cards: {},
    settings: {
      limit: 25,
      exams: 1,
      length: 15,
      free: false,
      early: false,
      sound: true,
      casual: false,
      depth: 0,
      freeze: 0,
      dark: false,
      board: 'slate',
      set: 'porcelain',
      accent: 'indigo',
      coordinates: 'small',
      lowMotion: false,
      skipBasics: false,
      displayName: '',
      goal: 'begin',
      target: 3,
      introduced: false,
      tour: -1,
      shadows: true,
      showMoves: true,
    },
    attempts: [],
    packs: [],
    mistakes: [],
    days: {},
    passes: [],
    combo: 0,
    backup: 0,
    created: Date.now(),
    accounts: defaultAccounts(),
    elo: defaultElo(),
    plan: defaultPlan(today),
    planLogs: {},
    visionLogs: [],
    woodpecker: defaultWoodpecker(today),
    gameReviews: [],
    recentGames: [],
  }
}

export function migrate(data: Progress) {
  if (![1, 2, 3, 4].includes(data.schemaVersion))
    throw Error('Phiên bản sao lưu không tương thích.')
  const base = fresh()
  const raw = structuredClone(data)
  const p: Progress = {
    ...base,
    ...raw,
    settings: { ...base.settings, ...raw.settings },
    accounts: { ...base.accounts, ...(raw.accounts ?? {}) },
    elo: {
      baselineBySource: { ...(raw.elo?.baselineBySource ?? {}) },
      currentBySource: { ...(raw.elo?.currentBySource ?? {}) },
      snapshots: Array.isArray(raw.elo?.snapshots) ? raw.elo.snapshots : [],
    },
    plan: { ...base.plan, ...(raw.plan ?? {}) },
    planLogs:
      raw.planLogs && typeof raw.planLogs === 'object' ? raw.planLogs : {},
    visionLogs: Array.isArray(raw.visionLogs) ? raw.visionLogs : [],
    woodpecker: {
      ...base.woodpecker,
      ...(raw.woodpecker ?? {}),
      history: Array.isArray(raw.woodpecker?.history)
        ? raw.woodpecker.history
        : [],
    },
    gameReviews: Array.isArray(raw.gameReviews) ? raw.gameReviews : [],
    recentGames: Array.isArray(raw.recentGames) ? raw.recentGames : [],
    schemaVersion: 4,
  }
  p.seenGuides = Array.isArray(p.seenGuides)
    ? [...new Set(p.seenGuides.filter((id) => typeof id === 'string'))]
    : []
  p.plan.restDays = Array.isArray(p.plan.restDays)
    ? [...new Set(p.plan.restDays.filter((n) => n >= 0 && n <= 6))]
    : base.plan.restDays
  p.plan.busyDays = Array.isArray(p.plan.busyDays)
    ? [...new Set(p.plan.busyDays.filter((d) => typeof d === 'string'))]
    : []
  p.accounts.lichess =
    typeof p.accounts.lichess === 'string' ? p.accounts.lichess.trim() : ''
  p.accounts.chesscom =
    typeof p.accounts.chesscom === 'string' ? p.accounts.chesscom.trim() : ''
  const s = p.settings,
    defaults = base.settings
  if (typeof s.lowMotion !== 'boolean') s.lowMotion = false
  if (!boards.some((b) => b[0] === s.board)) s.board = defaults.board
  if (!sets.some((x) => x[0] === s.set)) s.set = defaults.set
  if (!accents.some((x) => x[0] === s.accent)) s.accent = defaults.accent
  if (!aims.some((x) => x.key === s.goal)) s.goal = defaults.goal
  if (!goals.includes(s.target)) s.target = defaults.target
  if (!['small', 'regular', 'off'].includes(s.coordinates))
    s.coordinates = defaults.coordinates
  if (!Number.isInteger(s.tour) || s.tour < -1) s.tour = -1
  s.displayName =
    typeof s.displayName === 'string' ? s.displayName.slice(0, 28) : ''
  const mastery: Record<string, number> = {},
    cards: Record<string, FS> = {}
  for (const [k, v] of Object.entries(p.mastery))
    for (const id of redirects[k] ?? [k])
      mastery[id] = Math.max(mastery[id] || 0, v)
  for (const [k, v] of Object.entries(p.cards))
    for (const id of redirects[k] ?? [k]) {
      const c = structuredClone(v)
      c.card.due = new Date(c.card.due)
      if (c.card.last_review) c.card.last_review = new Date(c.card.last_review)
      if (!Number.isFinite(+c.card.due)) throw Error('Lịch ôn bị lỗi.')
      if (!cards[id] || cards[id].lastReviewAt < c.lastReviewAt) cards[id] = c
    }
  for (const a of p.attempts)
    for (const q of a.questions) {
      const o = q.origin
      o.lessonId = redirects[o.lessonId]?.[0] ?? o.lessonId
    }
  if (p.last) p.last = redirects[p.last]?.[0] ?? p.last
  return { ...p, mastery, cards }
}

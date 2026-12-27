export type PlatformId = 'lichess' | 'chesscom'
export type TimePerf = 'rapid' | 'classical' | 'blitz'
export type EloSourceKey =
  | 'lichess_rapid'
  | 'lichess_classical'
  | 'lichess_blitz'
  | 'chesscom_rapid'
  | 'chesscom_blitz'
  | 'manual'

export type PlanPresetId =
  | 'light'
  | 'standard'
  | 'accelerated'
  | 'bootcamp'
  | 'custom'

export type FocusAreaId =
  | 'safety'
  | 'tactics'
  | 'strategy'
  | 'endgame'
  | 'openings'
  | 'calculation'

export type PlanTaskKind =
  | 'slow_games'
  | 'game_review'
  | 'tactics_calc'
  | 'woodpecker'
  | 'defensive_tactics'
  | 'vision'
  | 'chessnoob_lesson'
  | 'opening_fsrs'
  | 'endgame_sparring'
  | 'classic_game'
  | 'duolingo'

export interface LinkedAccounts {
  lichess: string
  chesscom: string
  primarySource: EloSourceKey
  preferredTrainer: 'lichess' | 'chesscom' | 'both'
  lastSyncedAt?: number
  lastSyncStatus?: {
    lichess?: 'ok' | 'not_found' | 'error' | 'cors_or_error'
    chesscom?: 'ok' | 'not_found' | 'error' | 'cors_or_error'
    message?: string
  }
}

export interface EloPoint {
  rating: number
  date: string
}

export interface EloCurrentPoint {
  rating: number
  updatedAt: number
}

export interface EloSnapshot {
  date: string
  rating: number
  source: EloSourceKey
}

export interface EloTracker {
  baselineBySource: Partial<Record<EloSourceKey, EloPoint>>
  currentBySource: Partial<Record<EloSourceKey, EloCurrentPoint>>
  snapshots: EloSnapshot[]
}

export interface TrainingPlan {
  configured: boolean
  preset: PlanPresetId
  startedAt: string
  dailyMinutes: number
  daysPerWeek: number
  /** 0 = T2, 1 = T3, ..., 6 = CN */
  restDays: number[]
  anchorTime: string
  minTimeControlSec: number
  minTimeControlLabel: string
  weeklySlowGames: number
  dailySlowGames: number
  weeklyLessons: number
  tacticsMinutes: number
  visionDaysPerWeek: number
  visionLevel: 1 | 2 | 3
  includeWoodpecker: boolean
  includeEndgame: boolean
  includeClassics: boolean
  includeDuolingo: boolean
  stopLossLimit: 0 | 2 | 3
  focusArea: FocusAreaId
  focusStartedAt: string
  focusWeeks: number
  busyDays: string[]
}

export interface PlanTaskLog {
  done: boolean
  mode: 'auto' | 'manual'
  completedAt: number
  score?: number
  total?: number
  durationSec?: number
  unit?: 'sec' | 'min'
  note?: string
}

export interface VisionLog {
  id: string
  date: string
  level: 1 | 2 | 3
  score: number
  durationSec: number
  platform: 'lichess' | 'chesscom' | 'mental'
  note?: string
}

export interface WoodpeckerCycleRecord {
  cycle: number
  days: number
  accuracy: number
  finishedAt: string
}

export interface WoodpeckerState {
  active: boolean
  setName: string
  totalPuzzles: number
  cycle: number
  solvedInCycle: number
  cycleStartedAt: string
  history: WoodpeckerCycleRecord[]
}

export interface GameReviewEntry {
  id: string
  gameId: string
  date: string
  platform: PlatformId | 'manual'
  opponent: string
  timeControl: string
  result: 'loss' | 'draw' | 'win'
  url?: string
  opening?: string
  selfChecked: boolean
  engineChecked: boolean
  tags: string[]
  lesson: string
}

export interface SyncedGame {
  id: string
  platform: PlatformId
  url: string
  playedAt: number
  day: string
  perf: TimePerf | 'bullet' | 'other'
  rated: boolean
  initialSec: number
  incrementSec: number
  timeControl: string
  side: 'white' | 'black'
  opponent: string
  opponentRating?: number
  myRating?: number
  ratingDiff?: number
  result: 'win' | 'loss' | 'draw'
  movesCount: number
  opening?: string
  eco?: string
  clockFlag?: 'too_fast' | 'time_trouble' | 'ok'
  remainingPct?: number
}

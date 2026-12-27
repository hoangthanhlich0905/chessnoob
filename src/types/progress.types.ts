import type { Card } from 'ts-fsrs'
import type { ExamAttempt } from './exam.types'
import type { PersonalPack } from './opening.types'
import type {
  EloTracker,
  GameReviewEntry,
  LinkedAccounts,
  PlanTaskLog,
  SyncedGame,
  TrainingPlan,
  VisionLog,
  WoodpeckerState,
} from './plan.types'

export type FS = { card: Card; lastReviewAt: number; misses: number }
export type UserSettings = {
  limit: number
  exams: number
  length: number
  free: boolean
  early: boolean
  sound: boolean
  casual: boolean
  depth: number
  freeze: number
  dark: boolean
  board: string
  set: string
  accent: string
  coordinates: 'small' | 'regular' | 'off'
  displayName: string
  lowMotion: boolean
  allowMotion?: boolean
  skipBasics: boolean
  goal: string
  target: number
  introduced: boolean
  tour: number
  shadows: boolean
  showMoves: boolean
}
export interface Progress {
  schemaVersion: number
  seenGuides: string[]
  basics: string[]
  mastery: Record<string, number>
  cards: Record<string, FS>
  settings: UserSettings
  attempts: ExamAttempt[]
  packs: PersonalPack[]
  mistakes: { day: string; id: string; tag: string }[]
  days: Record<string, { xp: number; reviews: number; lessons: number }>
  passes: string[]
  last?: string
  combo: number
  backup: number
  created: number
  accounts: LinkedAccounts
  elo: EloTracker
  plan: TrainingPlan
  planLogs: Record<string, Record<string, PlanTaskLog>>
  visionLogs: VisionLog[]
  woodpecker: WoodpeckerState
  gameReviews: GameReviewEntry[]
  recentGames: SyncedGame[]
}

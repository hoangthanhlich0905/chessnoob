import type { Side } from './chess.types'
export interface OpeningMoveStep {
  san: string
  actor: 'user' | 'opponent'
  goal: string
  thinking: string
  hintText?: string
  acceptableAlternatives?: { san: string; note: string }[]
  commonMistakes?: {
    wrongSan: string
    whyWrong: string
    refutationLine: string[]
  }[]
}
export interface OpeningVariation {
  id: string
  title: string
  frequency: 'core' | 'standard' | 'deep'
  side: Side
  startFen?: string
  moves: OpeningMoveStep[]
  summaryPlan: string
}
export interface PersonalPack {
  id: string
  title: string
  side: Side
  pgn: string
}

import type { Side } from './chess.types'
export type OpeningVisualKind = 'threat' | 'control' | 'plan'
export type OpeningVisualBadge =
  | '!'
  | 'x'
  | 'star'
  | 'shield'
  | '1'
  | '2'
  | '3'
export interface OpeningVisual {
  kind: OpeningVisualKind
  from?: string
  to: string
  badge?: OpeningVisualBadge
  label?: string
}
export interface OpeningMoveStep {
  san: string
  actor: 'user' | 'opponent'
  goal: string
  thinking: string
  hintText?: string
  visuals?: OpeningVisual[]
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

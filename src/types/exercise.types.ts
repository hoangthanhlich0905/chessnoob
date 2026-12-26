import type { Side } from './chess.types'
export type ExerciseItem = {
  prompt: string
  explanation: string
  fen?: string
  side?: Side
} & (
  | { type: 'opening-learn' | 'opening-drill'; variationId: string }
  | {
      type:
        | 'board-quiz'
        | 'flashcard'
        | 'blind-calc'
        | 'compare-moves'
        | 'real-intuition'
        | 'capture-math'
        | 'blunder-timer'
      options: string[]
      correct: number
      candidateSan?: string
      arrows?: string[]
      line?: string[]
      seconds?: number
    }
  | {
      type: 'board-spotter'
      targets: string[]
      skeleton?: boolean
      options?: string[]
      correct?: number
    }
  | { type: 'priority-sort'; items: string[] }
  | { type: 'vision-gym'; mode: 'coords' | 'color' | 'lpdo' | 'knight' }
  | {
      type: 'guess-move' | 'tactical-puzzle'
      line: string[]
      wood?: boolean
      memorize?: boolean
      decisions?: number[]
      notes?: string[]
    }
  | { type: 'live-stockfish'; plies: number }
)

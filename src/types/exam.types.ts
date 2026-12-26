import type { ExerciseItem } from './exercise.types'
import type { Side } from './chess.types'
export interface KnowledgeOrigin {
  trackId: string
  unitId: string
  lessonId: string
  conceptLabel: string
  side?: Side
}
export type Question = { origin: KnowledgeOrigin; item: ExerciseItem }
export type Answer = {
  ok: boolean
  value: string
  fen?: string
  expected?: string
  played?: string
}
export interface ExamAttempt {
  id: string
  topic: string
  title: string
  day: string
  started: number
  elapsed: number
  end?: number
  questions: Question[]
  answers: Answer[]
  casual: boolean
  bypass?: string
}

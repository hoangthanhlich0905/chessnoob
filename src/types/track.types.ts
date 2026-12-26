import type { Side } from './chess.types'
import type { OpeningVariation } from './opening.types'
import type { ExerciseItem } from './exercise.types'
export interface LessonNode {
  id: string
  title: string
  body: string
  activities: ExerciseItem[]
  lines?: OpeningVariation[]
  challenge?: number
}
export interface UnitDefinition {
  id: string
  title: string
  lessons: LessonNode[]
}
export interface TrackDefinition {
  id: string
  name: string
  icon: string
  group: string
  axis: number
  side?: Side
  eco?: string
  preview?: string
  load: () => Promise<{ default: UnitDefinition[] }>
}
export type Track = TrackDefinition & { units: UnitDefinition[] }
export type Source = { track: Track; unit: UnitDefinition; lesson: LessonNode }

import type { LessonNode } from '@models/track.types'
import type { ExerciseItem } from '@models/exercise.types'

// Preserve all authored exercise modes in pedagogical order:
// 1. Theory check (board-quiz) -> 2. Interactive board drills & tactics -> 3. Live Stockfish sparring.
export function boardPractice(l: LessonNode): ExerciseItem[] {
  if (l.lines) return []
  const items: ExerciseItem[] = []
  for (const a of l.activities) {
    if (a.type === 'board-spotter' && !a.options) {
      // Skip bare duplicate spotter if an identical-target guided spotter already exists in this lesson.
      const hasGuided = l.activities.some(
        (x) =>
          x !== a &&
          x.type === 'board-spotter' &&
          Boolean(x.options) &&
          x.fen === a.fen &&
          x.targets.join() === a.targets.join(),
      )
      if (hasGuided) continue
    }
    items.push(a)
  }
  return [
    ...items.filter((a) => a.type === 'board-quiz'),
    ...items.filter(
      (a) => a.type !== 'board-quiz' && a.type !== 'live-stockfish',
    ),
    ...items.filter((a) => a.type === 'live-stockfish'),
  ]
}


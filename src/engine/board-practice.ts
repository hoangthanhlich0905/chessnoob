import type { LessonNode } from '@models/track.types'
import type { ExerciseItem } from '@models/exercise.types'
import { play } from './chess-core'
// Written scenarios belong to the theory section. Board lessons use moves and square selection.
export function boardPractice(l: LessonNode): ExerciseItem[] {
  if (l.lines) return []
  if (!l.activities.some((a) => a.fen || a.type === 'vision-gym'))
    return l.activities
  const items: ExerciseItem[] = []
  for (const a of l.activities) {
    if (
      a.type === 'board-quiz' ||
      a.type === 'flashcard' ||
      a.type === 'priority-sort'
    )
      continue
    if (a.type === 'board-spotter') {
      if (
        a.options &&
        l.activities.some(
          (x) =>
            x.type === 'board-spotter' &&
            !x.options &&
            x.targets.join() === a.targets.join(),
        )
      )
        continue
      items.push({
        type: 'board-spotter',
        fen: a.fen,
        prompt: a.options ? a.prompt.split('. ')[0] + '.' : a.prompt,
        targets: a.targets,
        skeleton:
          a.skeleton ||
          l.activities.some((x) => x.type === 'board-spotter' && x.skeleton),
        explanation: a.explanation,
      })
      continue
    }
    if (a.type === 'compare-moves' && a.arrows) {
      items.push({
        type: 'tactical-puzzle',
        prompt: a.prompt,
        fen: a.fen,
        line: [a.arrows[a.correct]],
        explanation: a.explanation,
      })
      continue
    }
    if (a.type === 'blind-calc' && a.line) {
      items.push({
        type: 'tactical-puzzle',
        memorize: true,
        prompt: 'Tính trong đầu rồi chơi lại biến này. Đối thủ sẽ tự đáp.',
        line: a.line,
        fen: a.fen,
        explanation: a.explanation,
      })
      continue
    }
    if (a.type === 'capture-math' && a.line) {
      items.push({
        type: 'tactical-puzzle',
        prompt:
          'Thực hiện chuỗi ăn đổi trên ' +
          a.line[0].slice(-2) +
          '. Tính xem ai được lợi.',
        line: a.line,
        fen: a.fen,
        explanation: a.explanation,
      })
      continue
    }
    if (
      (a.type === 'blunder-timer' || a.type === 'real-intuition') &&
      a.candidateSan
    ) {
      const counter = !!a.line?.length
      items.push({
        type: 'tactical-puzzle',
        prompt: counter
          ? 'Đối thủ vừa đi ' + a.candidateSan + '. Hãy đáp trả.'
          : a.type === 'real-intuition'
            ? 'Chiếu bí trong một nước.'
            : 'Đi ' + a.candidateSan + ' để phát triển quân.',
        fen: counter ? play([a.candidateSan], a.fen).fen() : a.fen,
        line: counter ? a.line! : [a.candidateSan],
        explanation: a.explanation,
      })
      continue
    }
    items.push(a)
  }
  return [
    ...items.filter((a) => a.type !== 'live-stockfish'),
    ...items.filter((a) => a.type === 'live-stockfish'),
  ]
}

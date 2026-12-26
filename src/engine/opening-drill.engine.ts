import type { OpeningVariation, OpeningMoveStep } from '@models/opening.types'
import { turn, play } from './chess-core'
import { Chess } from 'chess.js'
export function feedback(s: OpeningMoveStep, san: string) {
  if (san === s.san) return { kind: 'good', text: 'Chính xác!' }
  const other = s.acceptableAlternatives?.find((a) => a.san === san)
  if (other)
    return {
      kind: 'soft',
      text: other.note + ' Thử lại theo kế hoạch ' + s.san + '.',
    }
  const trap = s.commonMistakes?.find((a) => a.wrongSan === san)
  return {
    kind: 'bad',
    text: trap?.whyWrong ?? 'Nước này nằm ngoài biến. ' + s.goal,
    line: trap?.refutationLine,
  }
}
export const initial = (v: OpeningVariation) =>
  v.moves[0].actor === 'user' ? 0 : 1
export function raid(v: OpeningVariation) {
  const end = v.moves.findLastIndex((m) => m.actor === 'user')
  const n = Math.max(initial(v), Math.min(end - 4, initial(v) + 6))
  const fen = play(
    v.moves.slice(0, n).map((m) => m.san),
    v.startFen,
  ).fen()
  return {
    fen,
    line: v.moves.slice(n, Math.min(end + 1, n + 5)).map((m) => m.san),
    side: turn(fen),
  }
}
export function finalFen(v: OpeningVariation) {
  return play(
    v.moves.map((m) => m.san),
    v.startFen ?? new Chess().fen(),
  ).fen()
}

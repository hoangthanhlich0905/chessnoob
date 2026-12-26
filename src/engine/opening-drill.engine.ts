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

const ITALIAN_STEM = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']

// Jump directly to the branch point of a variation so users don't repeat basic setup moves.
export function branchStart(
  v: OpeningVariation,
  peers: OpeningVariation[] = [],
): number {
  const base = initial(v)
  if (v.moves.length <= base + 5) return base

  let shared = 0
  if (
    !v.startFen &&
    ITALIAN_STEM.every((san, idx) => v.moves[idx]?.san === san)
  ) {
    shared = ITALIAN_STEM.length
  }

  for (const peer of peers) {
    if (peer.id === v.id) continue
    let k = 0
    const limit = Math.min(v.moves.length, peer.moves.length)
    while (k < limit && v.moves[k].san === peer.moves[k].san) k++
    if (k < v.moves.length) shared = Math.max(shared, k)
  }

  if (shared <= base) return base

  let start = shared
  while (start < v.moves.length && v.moves[start].actor !== 'user') start++
  if (start >= v.moves.length) start = v.moves.length - 1
  while (start > base && v.moves[start].actor !== 'user') start--

  const remainingUser = (idx: number) =>
    v.moves.slice(idx).filter((m) => m.actor === 'user').length
  while (start > base && remainingUser(start) < 2) {
    start = Math.max(base, start - 2)
    while (start > base && v.moves[start].actor !== 'user') start--
  }

  return start
}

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

import type { OpeningVariation, OpeningMoveStep } from '@models/opening.types'
import type { Side } from '@models/chess.types'
import { turn, play, pieceNames } from './chess-core'
import { Chess } from 'chess.js'

export interface BranchMoveDetail {
  san: string
  from: string
  to: string
  pieceName: string
  notation: string
}

export interface BranchInfo {
  ply: number
  moveNo: number
  mover: Side
  moveNotation: string
  by: 'opponent' | 'user'
  altNotation?: string
  refTitle: string
  isExtension: boolean
  replyNotation?: string
  divGoal: string
  plan: string
  commonSans: string[]
  divMove: BranchMoveDetail
  altMove?: BranchMoveDetail
  replyMove?: BranchMoveDetail
}

function moveDetail(
  fen: string,
  san: string,
  notation: string,
): BranchMoveDetail {
  const m = new Chess(fen).move(san)
  return {
    san,
    from: m.from,
    to: m.to,
    pieceName: pieceNames[m.piece],
    notation,
  }
}

export function formatMoveAt(
  v: OpeningVariation,
  ply: number,
): { moveNo: number; mover: Side; notation: string } {
  const startWhite = !v.startFen || turn(v.startFen) === 'white'
  const mover: Side = startWhite
    ? ply % 2 === 0
      ? 'white'
      : 'black'
    : ply % 2 === 0
      ? 'black'
      : 'white'
  const baseNo = v.startFen ? Number(v.startFen.split(' ')[5] || 1) : 1
  const moveNo = baseNo + Math.floor((ply + (startWhite ? 0 : 1)) / 2)
  const san = v.moves[ply]?.san ?? ''
  return {
    moveNo,
    mover,
    notation: mover === 'white' ? `${moveNo}. ${san}` : `${moveNo}...${san}`,
  }
}

export function variantTag(
  v: OpeningVariation,
  siblings: OpeningVariation[],
): string {
  const others = siblings.filter((s) => s.id !== v.id)
  if (!others.length || !v.moves.length) {
    return v.moves.length
      ? formatMoveAt(v, v.moves.length - 1).notation
      : ''
  }
  let bestPly = -1
  for (const other of others) {
    let k = 0
    const limit = Math.min(v.moves.length, other.moves.length)
    while (k < limit && v.moves[k].san === other.moves[k].san) k++
    if (k < v.moves.length) bestPly = Math.max(bestPly, k)
  }
  const ply = bestPly >= 0 ? bestPly : v.moves.length - 1
  return formatMoveAt(v, ply).notation
}

export function describeBranch(
  v: OpeningVariation,
  peers: OpeningVariation[] = [],
): BranchInfo | null {
  let bestRef: OpeningVariation | null = null
  let bestShared = 0
  let bestIsExt = true

  for (const peer of peers) {
    if (peer.id === v.id) continue
    if ((peer.startFen ?? '') !== (v.startFen ?? '')) continue
    let k = 0
    const limit = Math.min(v.moves.length, peer.moves.length)
    while (k < limit && v.moves[k].san === peer.moves[k].san) k++
    if (k === 0 || k >= v.moves.length) continue
    const isExt = k === peer.moves.length
    if (
      k > bestShared ||
      (k === bestShared && (!isExt || bestIsExt))
    ) {
      bestShared = k
      bestRef = peer
      bestIsExt = isExt
    }
  }

  if (!bestRef || bestShared < 1) return null

  const commonSans = v.moves.slice(0, bestShared).map((m) => m.san)
  const commonFen = play(commonSans, v.startFen).fen()
  const divStep = v.moves[bestShared]
  const fmt = formatMoveAt(v, bestShared)
  const divMove = moveDetail(commonFen, divStep.san, fmt.notation)

  const altStep = !bestIsExt ? bestRef.moves[bestShared] : undefined
  const altNotation = altStep
    ? formatMoveAt(bestRef, bestShared).notation
    : undefined
  const altMove =
    altStep && altNotation
      ? moveDetail(commonFen, altStep.san, altNotation)
      : undefined

  const replyStep =
    divStep.actor === 'opponent' ? v.moves[bestShared + 1] : undefined
  const replyNotation = replyStep
    ? formatMoveAt(v, bestShared + 1).notation
    : undefined
  const replyMove =
    replyStep && replyNotation
      ? moveDetail(
          play([divStep.san], commonFen).fen(),
          replyStep.san,
          replyNotation,
        )
      : undefined

  return {
    ply: bestShared,
    moveNo: fmt.moveNo,
    mover: fmt.mover,
    moveNotation: fmt.notation,
    by: divStep.actor,
    altNotation,
    refTitle: bestRef.title,
    isExtension: bestIsExt,
    replyNotation,
    divGoal: divStep.goal,
    plan: v.summaryPlan,
    commonSans,
    divMove,
    altMove,
    replyMove,
  }
}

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

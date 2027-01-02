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
  /** Mô tả tự nhiên tiếng Việt: "nhập thành ngắn", "tốt a6", "tượng ăn f7", ... */
  phrase: string
  /** Mô tả hành động: "nhập thành ngắn", "đi tốt vào a6", "dùng tượng ăn f7", ... */
  action: string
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
  const pieceName = pieceNames[m.piece]
  const isLongCastle = san.startsWith('O-O-O')
  const isShortCastle = !isLongCastle && san.startsWith('O-O')
  const phrase = isLongCastle
    ? 'nhập thành dài'
    : isShortCastle
      ? 'nhập thành ngắn'
      : m.captured
        ? `${pieceName} ăn ${m.to}`
        : `${pieceName} ${m.to}`
  const action = isLongCastle
    ? 'nhập thành dài'
    : isShortCastle
      ? 'nhập thành ngắn'
      : m.captured
        ? `dùng ${pieceName} ăn ${m.to}`
        : `đi ${pieceName} vào ${m.to}`
  return {
    san,
    from: m.from,
    to: m.to,
    pieceName,
    notation,
    phrase,
    action,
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
  let bestIsSibling = false

  for (const peer of peers) {
    if (peer.id === v.id) continue
    if ((peer.startFen ?? '') !== (v.startFen ?? '')) continue
    let k = 0
    const limit = Math.min(v.moves.length, peer.moves.length)
    while (k < limit && v.moves[k].san === peer.moves[k].san) k++
    if (k === 0 || k >= v.moves.length) continue
    const isExt = k === peer.moves.length
    const isSibling = /^Biến \d+$/.test(peer.title)
    const isBetter =
      k > bestShared ||
      (k === bestShared &&
        ((!isExt && bestIsExt) ||
          (isExt === bestIsExt && isSibling && !bestIsSibling) ||
          (isExt === bestIsExt && isSibling && bestIsSibling)))
    // Với các bài khác trước đó (không phải biến cùng bài), giữ bài GỐC ĐẦU TIÊN giới thiệu nhánh đó
    // thay vì ghi đè bằng các bài phụ / bài thử thách phía sau.
    if (isBetter) {
      bestShared = k
      bestRef = peer
      bestIsExt = isExt
      bestIsSibling = isSibling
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

const OPENING_STEMS = [
  ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'],
  ['c4', 'e5', 'Nc3', 'Nc6', 'g3'],
  ['c4', 'e5', 'Nc3', 'Nf6', 'g3'],
  ['c4', 'c5', 'Nf3', 'Nf6', 'Nc3'],
  ['e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6'],
]

// Vào thẳng đúng điểm rẽ nhánh (hoặc ngay sau nước rẽ nhánh của đối thủ) mà không tele lùi về nước cũ đã học.
export function branchStart(
  v: OpeningVariation,
  peers: OpeningVariation[] = [],
): number {
  const base = initial(v)
  if (v.moves.length <= base + 5) return base

  const div = describeBranch(v, peers)
  let shared = 0
  if (div) {
    shared = div.ply
  } else if (!v.startFen) {
    const stem = OPENING_STEMS.find((s) =>
      s.every((san, idx) => v.moves[idx]?.san === san),
    )
    if (stem) shared = stem.length
  }

  if (shared <= base) return base

  // Nếu là bài nối tiếp ngắn từ nhánh gốc nước 3-4 có bẫy quan trọng ngay trước điểm nối (ví dụ 4.d3 tránh 4.Nc3??),
  // bắt đầu từ chính nước thiết lập bẫy đó để người học được thấy nút "Xem bẫy".
  if (
    div?.isExtension &&
    div.ply <= 7 &&
    div.ply - 1 >= base &&
    v.moves[div.ply - 1]?.actor === 'user' &&
    (v.moves[div.ply - 1]?.commonMistakes?.length ?? 0) > 0
  ) {
    return div.ply - 1
  }

  let start = shared
  while (start < v.moves.length && v.moves[start].actor !== 'user') start++
  if (start >= v.moves.length) start = v.moves.length - 1
  while (start > base && v.moves[start].actor !== 'user') start--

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

import { useState } from 'react'
import { Chess } from 'chess.js'
import { Board } from '@shared/components/ChessBoard'
import { play, arrow, turn } from '@engine/chess-core'
import { best } from '@engine/stockfish.service'
import type { ExerciseItem } from '@models/exercise.types'
import type { Answer } from '@models/exam.types'
import type { ArrowShape } from '@models/chess.types'

function lastSquares(base: string, seq: string[]): [string, string] | undefined {
  if (!seq.length) return undefined
  try {
    const c = new Chess(base)
    let last: { from: string; to: string } | undefined
    for (const san of seq) last = c.move(san)
    return last ? [last.from, last.to] : undefined
  } catch {
    return undefined
  }
}

export function Replay({ a, answer: r }: { a: ExerciseItem; answer: Answer }) {
  const [seq, set] = useState<string[] | null>(null),
    [busy, wait] = useState(false),
    [msg, notify] = useState('')
  const base = r.fen || a.fen
  if (!base) return null

  const showPlayed = r.ok && Boolean(r.played)
  const settledSeq = showPlayed ? [r.played!] : []
  const activeSeq = seq ?? settledSeq
  const displayFen = play(activeSeq, base).fen()
  const lastMove = lastSquares(base, activeSeq)

  const marks: ArrowShape[] = []
  if (seq === null) {
    if (showPlayed && r.played) {
      marks.push(arrow(base, r.played, 'green'))
    } else if (r.played && r.expected) {
      marks.push(arrow(base, r.expected))
      if (!r.ok) marks.push(arrow(base, r.played, 'red'))
    } else if ('targets' in a) {
      for (const t of a.targets) marks.push([t, '', 'green'])
      if (!r.ok && /^[a-h][1-8]/.test(r.value))
        marks.push([r.value.slice(0, 2), '', 'red'])
    } else if ('arrows' in a && a.arrows) {
      marks.push(arrow(base, a.arrows[a.correct]))
      if (!r.ok && a.options.includes(r.value))
        marks.push(arrow(base, a.arrows[a.options.indexOf(r.value)], 'red'))
    } else if ('candidateSan' in a && a.candidateSan)
      marks.push(arrow(base, a.candidateSan, 'yellow'))
  }

  async function demo(counter = false) {
    wait(true)
    notify('')
    set([])
    const line = counter
      ? [r.played!]
      : r.fen
        ? [r.expected!]
        : [
            ...('candidateSan' in a && a.candidateSan ? [a.candidateSan] : []),
            ...('line' in a ? (a.line ?? []) : []),
          ]
    try {
      await new Promise((res) => setTimeout(res, 180))
      for (let i = 0; i < (counter ? 4 : Math.min(8, line.length)); i++) {
        if (!line[i]) {
          const c = play(line, base)
          if (c.isGameOver()) break
          line.push((await best(c.fen())).san)
        }
        set(line.slice(0, i + 1))
        await new Promise((res) => setTimeout(res, 620))
      }
      notify(line.join(' '))
    } catch {
      notify('Máy cờ chưa sẵn sàng.')
    } finally {
      wait(false)
      set(null)
    }
  }

  const hasDemo = ('line' in a && a.line?.length) || r.played
  const hasCounter = !r.ok && r.played
  return (
    <div className="replay stack">
      <Board
        fen={displayFen}
        side={
          a.type === 'blunder-timer' && r.fen
            ? turn(base)
            : (a.side ?? turn(base))
        }
        lastMove={lastMove}
        marks={marks}
      />
      {(hasDemo || hasCounter) && (
        <div className="inline wrap replayActions">
          {hasDemo && (
            <button disabled={busy} onClick={() => demo()}>
              Xem diễn biến
            </button>
          )}
          {hasCounter && (
            <button disabled={busy} onClick={() => demo(true)}>
              Xem phản đòn
            </button>
          )}
        </div>
      )}
      {msg && <small>{msg}</small>}
    </div>
  )
}


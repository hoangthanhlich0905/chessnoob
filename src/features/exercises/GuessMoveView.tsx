import { useState } from 'react'
import { Chess } from 'chess.js'
import { Board } from '@shared/components/ChessBoard'
import { play, turn, arrow } from '@engine/chess-core'
import type { Answer } from '@models/exam.types'
import type { ExerciseItem } from '@models/exercise.types'
export function GuessMoveView({
  a,
  done,
}: {
  a: Extract<ExerciseItem, { type: 'guess-move' | 'tactical-puzzle' }>
  done: (r: Answer) => void
}) {
  const [idx, next] = useState(0),
    [hits, hit] = useState(0),
    [san, show] = useState('')
  const n = a.decisions!.length,
    step = a.decisions![idx],
    base = play(a.line.slice(0, step), a.fen).fen(),
    expected = a.line[step]
  const correct = san === expected
  const displayFen = san && correct ? play([san], base).fen() : base
  const lastMove = (() => {
    if (!san || !correct) return undefined
    try {
      const m = new Chess(base).move(san)
      return [m.from, m.to] as [string, string]
    } catch {
      return undefined
    }
  })()
  return (
    <div className="arena">
      <Board
        fen={displayFen}
        side={a.side ?? turn(base)}
        lastMove={lastMove}
        marks={
          san
            ? [
                arrow(base, expected),
                ...(correct ? [] : [arrow(base, san, 'red')]),
              ]
            : []
        }
        move={
          san
            ? undefined
            : (v) => {
                show(v)
                if (v === expected) hit(hits + 1)
              }
        }
      />
      <div className="panel stack">
        <small>
          Lượt {idx + 1}/{n} · {hits} lần trùng khớp
        </small>
        <h2>{a.prompt}</h2>
        {san ? (
          <>
            <p className={correct ? 'notice' : 'notice soft'}>
              {correct ? 'Trùng khớp!' : 'Bạn đi ' + san + '.'} Kỳ thủ đã đi{' '}
              {expected}.
            </p>
            <p>{a.notes?.[idx] ?? a.explanation}</p>
            <button
              className="primary"
              onClick={() => {
                if (idx + 1 === n)
                  done({
                    ok: hits / n >= 0.5,
                    value: Math.round((100 * hits) / n) + '% trùng khớp',
                  })
                else {
                  show('')
                  next(idx + 1)
                }
              }}
            >
              Tiếp tục
            </button>
          </>
        ) : (
          <p>
            Đoán nước thứ {Math.floor(step / 2) + 1} của{' '}
            {turn(base) === 'white' ? 'Trắng' : 'Đen'}.
          </p>
        )}
      </div>
    </div>
  )
}

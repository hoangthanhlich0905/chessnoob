import { useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { Board } from '@shared/components/ChessBoard'
import { play, turn, arrow } from '@engine/chess-core'
import type { Answer } from '@models/exam.types'
import type { ExerciseItem } from '@models/exercise.types'
import { BlunderTimerView } from './BlunderTimerView'

function moveSpan(
  baseFen: string | undefined,
  seq: string[],
): [string, string] | undefined {
  if (!seq.length) return undefined
  try {
    const c = new Chess(baseFen)
    let last: { from: string; to: string } | undefined
    for (const san of seq) last = c.move(san)
    return last ? [last.from, last.to] : undefined
  } catch {
    return undefined
  }
}

export function TacticalPuzzleView({
  a,
  seconds,
  done,
}: {
  a: Extract<ExerciseItem, { type: 'tactical-puzzle' | 'guess-move' }>
  seconds?: number
  done: (r: Answer) => void
}) {
  const [memorizing, study] = useState(!!a.memorize)
  const [idx, advance] = useState(0),
    [pending, setPending] = useState(''),
    [hint, show] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const playedPrefix = pending ? [...a.line.slice(0, idx), pending] : a.line.slice(0, idx)
  const pos = play(a.line.slice(0, idx), a.fen).fen(),
    displayFen = play(playedPrefix, a.fen).fen(),
    lastMove = moveSpan(a.fen, playedPrefix),
    expected = a.line[idx]

  function move(san: string) {
    const ok = expected === san || (expected.endsWith('#') && san.endsWith('#'))
    if (!ok || idx + 2 >= a.line.length) {
      done({
        ok,
        value: san,
        fen: pos,
        expected: ok ? san : expected,
        played: san,
      })
    } else {
      show(false)
      setPending(san)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => {
        setPending('')
        advance(idx + 2)
      }, 280)
    }
  }
  return (
    <div className="arena">
      <Board
        fen={displayFen}
        side={a.side ?? turn(pos)}
        lastMove={lastMove}
        marks={hint && !pending ? [arrow(pos, expected)] : []}
        move={memorizing || pending ? undefined : move}
      />
      <div className="panel stack exercise">
        {seconds && (
          <BlunderTimerView
            limit={seconds}
            expired={() =>
              done({ ok: false, fen: pos, expected, value: 'Hết giờ' })
            }
          />
        )}
        <small>
          {turn(pos) === 'white' ? 'Trắng' : 'Đen'} đi · {1 + idx / 2}/
          {Math.ceil(a.line.length / 2)}
        </small>
        <h2>
          {a.memorize && !memorizing ? 'Chơi lại biến vừa tính' : a.prompt}
        </h2>
        {memorizing ? (
          <>
            <div className="history">
              {a.line.map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
            <button className="primary" onClick={() => study(false)}>
              Ẩn biến và bắt đầu
            </button>
          </>
        ) : (
          !location.hash.startsWith('#/exam/') && (
            <button onClick={() => show(!hint)}>
              {hint ? 'Ẩn gợi ý' : 'Gợi ý nước đi'}
            </button>
          )
        )}
        {idx > 0 && <b>Đối thủ vừa đi {a.line[idx - 1]}</b>}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Board } from '@shared/components/ChessBoard'
import { play, turn, arrow } from '@engine/chess-core'
import type { Answer } from '@models/exam.types'
import type { ExerciseItem } from '@models/exercise.types'
import { BlunderTimerView } from './BlunderTimerView'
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
    [hint, show] = useState(false)
  const pos = play(a.line.slice(0, idx), a.fen).fen(),
    expected = a.line[idx]
  function move(san: string) {
    const ok = expected === san || (expected.endsWith('#') && san.endsWith('#'))
    if (!ok || idx + 2 >= a.line.length)
      done({
        ok,
        value: san,
        fen: pos,
        expected: ok ? san : expected,
        played: san,
      })
    else {
      show(false)
      advance(idx + 2)
    }
  }
  return (
    <div className="arena">
      <Board
        fen={pos}
        side={a.side ?? turn(pos)}
        marks={hint ? [arrow(pos, expected)] : []}
        move={memorizing ? undefined : move}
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

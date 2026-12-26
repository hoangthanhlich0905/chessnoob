import { useEffect, useState } from 'react'

import { Board } from '@shared/components/ChessBoard'
import { best, stop } from '@engine/stockfish.service'
import { turn, play } from '@engine/chess-core'
import type { Answer } from '@models/exam.types'
export function Live({
  fen,
  side,
  plies = 0,
  done,
  skip,
}: {
  fen: string
  side?: 'white' | 'black'
  plies?: number
  done?: (a: Answer) => void
  skip?: () => void
}) {
  const [seq, set] = useState<string[]>([]),
    [error, err] = useState(''),
    [run, retry] = useState(0),
    [score, save] = useState<number>(),
    [bad, mark] = useState(false)
  const c = play(seq, fen),
    pos = c.fen(),
    human = side ?? turn(fen),
    bot = human !== turn(pos),
    over = c.isGameOver()
  useEffect(() => {
    if (!bot || over) return
    let active = true
    best(pos)
      .then(({ san, score: cp }) => {
        if (!active) return
        const fail =
          bad ||
          (score !== undefined && cp - score > 180) ||
          (score === undefined && cp > 350)
        mark(fail)
        save(cp)
        if (plies && seq.length + 1 >= plies)
          done?.({ ok: !fail, value: seq.concat(san).join(' ') })
        else set([...seq, san])
      })
      .catch(() => {
        if (active)
          err('Máy đã dừng. Thử lại khi có mạng hoặc tải máy trong Cài đặt.')
      })
    return () => {
      active = false
      stop()
    }
  }, [pos, run])
  useEffect(() => {
    if (over && done)
      done({ ok: c.isCheckmate() ? bot : !bad, value: seq.join(' ') || 'Hòa' })
  }, [over])
  return (
    <div className="arena">
      <Board
        fen={pos}
        side={human}
        move={bot || over ? undefined : (s) => set([...seq, s])}
      />
      <div className="panel stack">
        <h3>
          {over
            ? c.isCheckmate()
              ? bot
                ? 'Bạn thắng!'
                : 'Máy thắng'
              : 'Hòa cờ'
            : error
              ? 'Tạm dừng'
              : bot
                ? 'Máy đang nghĩ…'
                : 'Đến lượt bạn'}
        </h3>
        <p>
          {plies
            ? 'Thử thách ' +
              Math.ceil(seq.length / 2) +
              '/' +
              plies / 2 +
              ' nước'
            : 'Đấu tập · ' + (human === 'white' ? 'Trắng' : 'Đen')}
        </p>
        <small>{seq.join(' ')}</small>
        {error && (
          <>
            <p>{error}</p>
            <button
              onClick={() => {
                err('')
                retry(run + 1)
              }}
            >
              Thử lại
            </button>
            {skip && <button onClick={skip}>Đổi sang bài ngoại tuyến</button>}
          </>
        )}
        {!done && (
          <button
            onClick={() => {
              set([])
              err('')
              save(undefined)
              mark(false)
            }}
          >
            Bắt đầu lại
          </button>
        )}
      </div>
    </div>
  )
}

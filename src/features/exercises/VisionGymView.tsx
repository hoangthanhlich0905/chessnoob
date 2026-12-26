import { useState, useEffect } from 'react'
import { Board } from '@shared/components/ChessBoard'
import type { Answer } from '@models/exam.types'
const sq = (n: number) => 'abcdefgh'[n % 8] + (1 + Math.floor(n / 8))
export function Vision({
  mode,
  done,
}: {
  mode: string
  done: (a: Answer) => void
}) {
  const [n, set] = useState(20),
    [points, add] = useState(0),
    [time, tick] = useState(60)
  useEffect(() => {
    if (!time) {
      done({ ok: points >= 5, value: points + ' điểm' })
      return
    }
    const t = setTimeout(() => tick(time - 1), 1000)
    return () => clearTimeout(t)
  }, [time])
  const target = sq(n),
    loose = mode === 'lpdo',
    knight = mode === 'knight',
    color = mode === 'color'
  function choose(s: string) {
    const x = 'abcdefgh'.indexOf(s[0]),
      y = +s[1] - 1
    const right = loose
      ? s === (n % 2 ? 'h4' : 'a4')
      : knight
        ? Math.abs((x - (n % 8)) * (y - Math.floor(n / 8))) === 2
        : color
          ? s !== target && (x + y) % 2 === ((n % 8) + Math.floor(n / 8)) % 2
          : s === target
    add(Math.max(0, points + (right ? 1 : -1)))
    set((n + 17 + 2 * Math.floor(Math.random() * 20)) % 64)
  }
  const f = loose
    ? '4k3/8/8/8/' + (n % 2 ? 'B6N/1P6' : 'N6B/6P1') + '/8/4K3 w - - 0 1'
    : '8/8/8/8/8/8/8/8 w - - 0 1'
  return (
    <div className="arena">
      {
        <Board
          fen={f}
          coords={false}
          marks={knight ? [[target, '', 'blue']] : []}
          pick={choose}
        />
      }
      <div className="panel stack">
        <b>
          {time}s · {points} điểm
        </b>
        <h2>
          {loose
            ? 'Chạm quân nhẹ không được bảo vệ'
            : knight
              ? 'Chạm ô mã có thể tới từ ' + target
              : color
                ? 'Chạm một ô khác cùng màu với ' + target
                : 'Chạm ô ' + target}
        </h2>
      </div>
    </div>
  )
}

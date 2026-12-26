import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw, Lightbulb } from 'lucide-react'
import { arrow, play, turn } from '@engine/chess-core'
import { edit } from '@engine/storage.db'
import { award } from '@engine/fsrs.engine'
import { Board } from '@shared/components/ChessBoard'
import { basics } from '@content/basics'
import { Back, Bar, useP } from '@shared/ui'
export default function Basics() {
  const p = useP(),
    nav = useNavigate()
  const [index, select] = useState(() =>
    Math.max(
      0,
      basics.findIndex((b) => !p.basics.includes(b.id)),
    ),
  )
  const [hint, reveal] = useState(false),
    [move, set] = useState('')
  const b = basics[index],
    done = move === b.san,
    first = index < 2,
    final = index === basics.length - 1
  const change = (i: number) => {
    select(i)
    set('')
    reveal(false)
    window.scrollTo(0, 0)
  }
  function playMove(san: string) {
    set(san)
    if (san !== b.san || p.basics.includes(b.id)) return
    edit((d) => {
      d.basics.push(b.id)
      if (basics.every((x) => d.basics.includes(x.id))) award(d)
    })
  }
  return (
    <div className="stack">
      <div className="row">
        <Back to="/" label="Lộ trình" />
        <select
          aria-label="Bài làm quen"
          className="basicSelector"
          value={index}
          onChange={(e) => change(Number(e.target.value))}
        >
          {basics.map((x, i) => (
            <option key={x.id} value={i}>
              {i + 1}. {x.title}
              {p.basics.includes(x.id) ? ' ✓' : ''}
            </option>
          ))}
        </select>
      </div>
      <div className="arena basics">
        <Board
          key={b.id}
          fen={done ? play([move], b.fen).fen() : b.fen}
          side={turn(b.fen)}
          marks={!done && (hint || first) ? [arrow(b.fen, b.san)] : []}
          move={done ? undefined : playMove}
        />
        <div className="panel stack">
          <div className="row">
            <small>
              Làm quen · {index + 1}/{basics.length}
            </small>
            {done && <Check size={18} />}
          </div>
          <Bar value={(100 * (index + Number(done))) / basics.length} />
          <h2>{b.title}</h2>
          <p aria-live="polite">{done ? b.why : b.prompt}</p>
          {done ? (
            <>
              <b className="good notice">Chính xác · {b.san}</b>
              {final ? (
                <Link to="/track/mental-os" className="btn primary">
                  Học tư duy thực chiến <ArrowRight size={18} />
                </Link>
              ) : (
                <button className="primary" onClick={() => change(index + 1)}>
                  Tiếp theo <ArrowRight size={18} />
                </button>
              )}
              <button className="bare" onClick={() => change(index)}>
                <RotateCcw size={16} /> Đi lại
              </button>
            </>
          ) : (
            <>
              {move && (
                <p className="soft notice">
                  {move} hợp lệ. Hãy thử lại theo yêu cầu của bài.
                </p>
              )}
              {!first && (
                <button onClick={() => reveal(!hint)}>
                  <Lightbulb size={16} />
                  {hint ? 'Ẩn gợi ý' : 'Gợi ý nước đi'}
                </button>
              )}
              <button
                className="bare"
                onClick={() => {
                  edit((d) => {
                    d.settings.skipBasics = true
                  })
                  nav('/track/mental-os')
                }}
              >
                Tôi đã biết luật <ArrowRight size={15} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

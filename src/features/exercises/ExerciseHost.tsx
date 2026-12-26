import { useState } from 'react'
import type { ExerciseItem } from '@models/exercise.types'
import type { Answer } from '@models/exam.types'
import type { ArrowShape } from '@models/chess.types'
import { Board } from '@shared/components/ChessBoard'
import { play, turn, arrow, start } from '@engine/chess-core'
import { Live } from './LiveStockfishView'
import { Vision } from './VisionGymView'
import { PrioritySortView } from './PrioritySortView'
import { BoardQuizView } from './BoardQuizView'
import { BoardSpotterView } from './BoardSpotterView'
import { CompareMovesView } from './CompareMovesView'
import { BlindCalcView } from './BlindCalcView'
import { BlunderTimerView } from './BlunderTimerView'
import { RealIntuitionView } from './RealIntuitionView'
import { TacticalPuzzleView } from './TacticalPuzzleView'
import { GuessMoveView } from './GuessMoveView'
export const shuffle = <T,>(items: T[]) => {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export function Exercise({
  item: a,
  done,
  skip,
  seconds,
}: {
  item: ExerciseItem
  done: (a: Answer) => void
  skip?: () => void
  seconds?: number
}) {
  const [picked, pick] = useState(''),
    [bones, toggle] = useState(true),
    [counter, setCounter] = useState(false),
    [open, flip] = useState(false)
  const [order] = useState(() =>
    shuffle(
      a.type === 'priority-sort'
        ? a.items
        : 'options' in a
          ? (a.options ?? [])
          : [],
    ),
  )
  const timed = seconds ?? ('seconds' in a ? a.seconds : 0)
  if (a.type === 'guess-move') return <GuessMoveView a={a} done={done} />
  if (a.type === 'tactical-puzzle')
    return <TacticalPuzzleView a={a} done={done} seconds={seconds} />
  if (a.type === 'vision-gym') return <Vision mode={a.mode} done={done} />
  if (a.type === 'live-stockfish')
    return <Live fen={a.fen!} plies={a.plies} done={done} skip={skip} />
  const spot = a.type === 'board-spotter',
    base = a.fen || start
  const pos =
    counter && 'candidateSan' in a ? play([a.candidateSan!], base).fen() : base
  const side = a.side ?? turn(base)
  let marks: ArrowShape[] = []
  if ('arrows' in a && a.arrows)
    marks = a.arrows.map((m, i) => arrow(base, m, ['green', 'blue', 'red'][i]))
  if ('candidateSan' in a && a.candidateSan && !counter)
    marks = [arrow(base, a.candidateSan, 'yellow')]
  if (picked) marks = [[picked, '', 'blue']]
  function choose(v: string) {
    if ('options' in a && a.options) {
      const ok = a.options.indexOf(v) === a.correct
      if (a.type === 'blunder-timer' && a.correct && ok && a.line?.length) {
        setCounter(true)
        return
      }
      done({
        ok: ok && (!spot || a.targets.includes(picked)),
        value: (picked ? picked + ' · ' : '') + v,
        expected:
          (spot ? a.targets.join('/') + ' · ' : '') + a.options[a.correct!],
      })
    }
  }
  function move(san: string) {
    if (counter && 'line' in a) {
      done({
        ok: san === a.line![0],
        fen: pos,
        value: san,
        played: san,
        expected: a.line![0],
      })
      return
    }
  }
  if (a.type === 'compare-moves' && a.arrows)
    return (
      <CompareMovesView
        prompt={a.prompt}
        fen={pos}
        side={side}
        arrows={a.arrows}
        choose={choose}
      />
    )
  const modeHint =
    a.type === 'board-quiz'
      ? 'Trắc nghiệm kiểm tra lý thuyết'
      : a.type === 'capture-math'
        ? 'Tính chuỗi ăn đổi trước khi chọn'
        : a.type === 'blunder-timer'
          ? counter
            ? 'Đi nước trừng phạt đối thủ'
            : 'Kiểm tra an toàn trước khi hết giờ'
          : ''
  return (
    <div className={a.fen ? 'arena' : 'narrow'}>
      {a.fen && (
        <Board
          fen={pos}
          side={counter ? turn(pos) : side}
          marks={marks}
          move={counter ? move : undefined}
          skeleton={spot && a.skeleton && bones}
          pick={
            spot
              ? (sq) => {
                  pick(sq)
                  if (!a.options)
                    done({
                      ok: a.targets.includes(sq),
                      value: sq,
                      expected: a.targets.join('/'),
                    })
                }
              : undefined
          }
        />
      )}
      <div className="panel stack exercise">
        {!!timed && !counter && (
          <BlunderTimerView
            limit={timed}
            expired={() => done({ ok: false, value: 'Hết giờ' })}
          />
        )}
        {modeHint && <span className="overline">{modeHint}</span>}
        {a.fen && <small>{turn(pos) === 'white' ? 'Trắng' : 'Đen'} đi </small>}
        <h2>
          {counter
            ? 'Hãy đi nước phản đòn.'
            : spot && a.options
              ? picked
                ? a.prompt.substring(a.prompt.indexOf('. ') + 2)
                : a.prompt.split('. ')[0] + '.'
              : a.prompt}
        </h2>
        {spot && (
          <BoardSpotterView
            picked={picked}
            bones={bones}
            skeleton={a.skeleton}
            toggle={toggle}
          />
        )}
        {a.type === 'priority-sort' ? (
          <PrioritySortView items={a.items} order={order} done={done} />
        ) : a.type === 'blind-calc' ? (
          <BlindCalcView options={order} choose={choose} />
        ) : a.type === 'real-intuition' ? (
          <RealIntuitionView options={order} choose={choose} />
        ) : a.type === 'flashcard' ? (
          <>
            <button onClick={() => flip(!open)}>
              {open ? a.explanation : 'Lật thẻ'}
            </button>
            {open && (
              <button onClick={() => done({ ok: true, value: 'Đã xem' })}>
                Đã nhớ
              </button>
            )}
          </>
        ) : (
          !counter &&
          (!spot || picked) && <BoardQuizView options={order} choose={choose} />
        )}
      </div>
    </div>
  )
}

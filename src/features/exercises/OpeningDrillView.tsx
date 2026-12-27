import { Help } from '../welcome/Help'
import { useState, useEffect, useMemo } from 'react'
import { OpeningLearnView } from './OpeningLearnView'
import { Board } from '@shared/components/ChessBoard'
import { useP } from '@shared/ui'
import {
  feedback,
  initial,
  branchStart,
  describeBranch,
} from '@engine/opening-drill.engine'
import { play, arrow, pieceNames } from '@engine/chess-core'
import { edit } from '@engine/storage.db'
import { best, stop } from '@engine/stockfish.service'
import { inferOpeningVisuals } from '@content/openings/visuals'
import { Chess } from 'chess.js'
import type { OpeningVariation, OpeningVisual } from '@models/opening.types'
import type { ArrowShape } from '@models/chess.types'
import { Lightbulb, RotateCcw, FastForward, GitBranch } from 'lucide-react'

function lastMoveFrom(
  startFen: string | undefined,
  sans: string[],
): [string, string] | undefined {
  if (!sans.length) return undefined
  try {
    const c = new Chess(startFen)
    let last: { from: string; to: string } | undefined
    for (const san of sans) last = c.move(san)
    return last ? [last.from, last.to] : undefined
  } catch {
    return undefined
  }
}

function demoVisuals(baseFen: string, demo: string[]): OpeningVisual[] {
  if (!demo.length) return []
  try {
    const prev = play(demo.slice(0, -1), baseFen)
    const before = new Chess(prev.fen())
    const after = new Chess(prev.fen())
    const move = after.move(demo.at(-1)!)
    return inferOpeningVisuals(before, after, move, '')
  } catch {
    return []
  }
}

export function Drill({
  v,
  peers = [],
  drill,
  setDrill,
  complete,
  full = false,
}: {
  v: OpeningVariation
  peers?: OpeningVariation[]
  drill: boolean
  setDrill: (d: boolean) => void
  complete: (clean: boolean) => void
  full?: boolean
}) {
  const baseStart = initial(v)
  const smartStart = useMemo(() => branchStart(v, peers), [v.id, peers.length])
  const branch = useMemo(() => describeBranch(v, peers), [v.id, peers.length])
  const canSkip = smartStart > baseStart
  const [fromBranch, setFromBranch] = useState(canSkip)
  const startAt = fromBranch && canSkip ? smartStart : baseStart

  const p = useP(),
    [i, go] = useState(startAt),
    [hint, h] = useState(0),
    [bad, fail] = useState(false),
    [wrong, set] = useState(''),
    [demo, run] = useState<string[]>([]),
    [busy, wait] = useState(false),
    [msg, notify] = useState(''),
    [showVisuals, setShowVisuals] = useState(true),
    [activeVisual, setActiveVisual] = useState<number | null>(null)
  const moves = v.moves,
    step = moves[i],
    n = p.settings.depth
  const end =
    !full && drill && n ? Math.min(startAt + n * 2, moves.length) : moves.length
  const prefixSans = moves.slice(0, i).map((m) => m.san)
  const base = play(prefixSans, v.startFen).fen(),
    fen = play(demo, base).fen(),
    lastMove = lastMoveFrom(v.startFen, [...prefixSans, ...demo]),
    reaction = wrong ? feedback(step, wrong) : undefined
  useEffect(() => () => stop(), [])
  useEffect(() => {
    setActiveVisual(null)
  }, [i, drill, v.id])
  const mark: ArrowShape[] = demo.length
    ? [
        arrow(
          play(demo.slice(0, -1), base).fen(),
          demo.at(-1)!,
          wrong ? 'red' : 'green',
        ),
      ]
    : !drill || hint >= 3
      ? [arrow(base, step.san)]
      : hint >= 2
        ? [[arrow(base, step.san)[0], '', 'blue']]
        : []
  const visuals: OpeningVisual[] = demo.length
    ? demoVisuals(base, demo)
    : (!drill && showVisuals) || (drill && hint >= 3)
      ? (step.visuals ?? [])
      : []
  async function answer(san: string) {
    set(san)
    notify('')
    h(0)
    setActiveVisual(null)
    const r = feedback(step, san)
    if (r.kind === 'good') {
      set('')
      wait(true)
      run([san])
      await new Promise((res) => setTimeout(res, 320))
      if (i + 2 >= end) {
        if (i + 1 < end) {
          run([san, moves[i + 1].san])
          await new Promise((res) => setTimeout(res, 480))
        }
        if (drill) {
          wait(false)
          complete(!bad)
        } else {
          run([])
          wait(false)
          go(startAt)
          setDrill(true)
        }
      } else {
        run([])
        wait(false)
        go(i + 2)
      }
    } else if (r.kind === 'bad') {
      fail(true)
      if (drill)
        edit((d) => {
          d.combo = 0
        })
      run([san])
      wait(true)
      if (drill && r.line) {
        await replay(san, r.line)
        return
      }
      await new Promise((res) => setTimeout(res, 480))
      run([])
      wait(false)
    }
  }
  async function replay(san: string, line?: string[]) {
    wait(true)
    run([san])
    notify('')
    try {
      const seq = line ?? [(await best(play([san], base).fen())).san]
      for (let k = 0; k < seq.length; k++) {
        await new Promise((res) => setTimeout(res, 680))
        run([san, ...seq.slice(0, k + 1)])
      }
      notify('Phản đòn: ' + seq.join(' '))
      await new Promise((res) => setTimeout(res, 920))
    } catch {
      notify('Không tìm được phản đòn. Kiểm tra máy cờ trong Cài đặt.')
    } finally {
      wait(false)
      run([])
    }
  }
  const expected = new Chess(base).move(step.san)
  const branchMoveNo = Math.floor(smartStart / 2) + 1
  return (
    <div className="arena">
      <Board
        fen={fen}
        side={v.side}
        lastMove={lastMove}
        move={busy ? undefined : answer}
        marks={mark}
        visuals={visuals}
        activeVisual={!drill && !demo.length ? activeVisual : null}
      />
      <div className="panel stack moveGuide">
        <div className="tabs split">
          {['Học từng nước', 'Luyện thuộc'].map((s, j) => (
            <button
              key={s}
              disabled={busy}
              className={drill === !!j ? 'active' : ''}
              onClick={() => {
                set('')
                go(startAt)
                setDrill(!!j)
                fail(false)
                h(0)
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {canSkip && (
          <div className="row branchSwitch">
            <small className="inline">
              <FastForward size={14} />
              {fromBranch
                ? 'Vào thẳng điểm rẽ nhánh (nước ' + branchMoveNo + ')'
                : 'Đang luyện từ nước 1'}
            </small>
            <button
              type="button"
              className="bare branchBtn"
              disabled={busy}
              onClick={() => {
                const nextFast = !fromBranch
                setFromBranch(nextFast)
                set('')
                h(0)
                fail(false)
                go(nextFast ? smartStart : baseStart)
              }}
            >
              {fromBranch ? 'Đánh từ nước 1' : 'Vào thẳng nhánh'}
            </button>
          </div>
        )}
        {branch && (
          <div className="branchContext">
            <div className="branchContextHead">
              <GitBranch size={15} />
              <b>
                {branch.by === 'opponent'
                  ? `Khi ${branch.mover === 'white' ? 'Trắng' : 'Đen'} đi ${branch.moveNotation}`
                  : drill
                    ? `Phương án · ${v.title}`
                    : `Phương án khác · ${branch.mover === 'white' ? 'Trắng' : 'Đen'} đi ${branch.moveNotation}`}
              </b>
            </div>
            <small>
              {branch.by === 'opponent' ? (
                <>
                  {branch.altNotation ? (
                    <>
                      Khác <strong>{branch.refTitle}</strong> (
                      {branch.altNotation})
                    </>
                  ) : (
                    <>
                      Tiếp từ <strong>{branch.refTitle}</strong>
                    </>
                  )}
                  {!drill && branch.replyNotation ? (
                    <>
                      {' '}
                      → {v.side === 'white' ? 'Trắng' : 'Đen'} đáp{' '}
                      <strong>{branch.replyNotation}</strong>.
                    </>
                  ) : (
                    '.'
                  )}
                </>
              ) : branch.altNotation ? (
                drill ? (
                  <>
                    Khác <strong>{branch.refTitle}</strong> (thay cho{' '}
                    {branch.altNotation}) từ nước {branch.moveNo}.
                  </>
                ) : (
                  <>
                    Thay vì <strong>{branch.altNotation}</strong> ở{' '}
                    <strong>{branch.refTitle}</strong>.
                  </>
                )
              ) : (
                <>
                  Nối tiếp từ <strong>{branch.refTitle}</strong> từ nước{' '}
                  {branch.moveNo}.
                </>
              )}
            </small>
          </div>
        )}
        <div className="row drillMeta">
          <small className="withHelp">
            {v.side === 'white' ? 'Trắng' : 'Đen'} · Nước{' '}
            {Math.floor(i / 2) + 1}/{Math.ceil(end / 2)}
            <Help topic="drill" />
          </small>
          <span
            className={'drillBadge' + (busy && !wrong ? ' show' : '')}
            aria-live="polite"
          >
            Chính xác!
          </span>
        </div>
        <div className="row">
          <h2>{!drill ? 'Đi ' + step.san : 'Đến lượt bạn'}</h2>
          {!drill && (
            <small className="pieceHint">
              {pieceNames[expected.piece]} {expected.from} → {expected.to}
            </small>
          )}
        </div>
        {!drill && (
          <OpeningLearnView
            step={step}
            busy={busy}
            showVisuals={showVisuals}
            toggleVisuals={() => {
              setShowVisuals((x) => !x)
              setActiveVisual(null)
            }}
            activeVisual={activeVisual}
            setActiveVisual={setActiveVisual}
            trap={(san, line) => {
              set(san)
              replay(san, line)
            }}
          />
        )}
        {drill && (
          <>
            <p>
              {hint === 0
                ? 'Đi đúng biến đã học.'
                : hint === 1
                  ? step.hintText
                  : hint === 2
                    ? 'Chọn quân ' +
                      pieceNames[expected.piece] +
                      ' ở ' +
                      expected.from
                    : 'Đi ' + step.san}
            </p>
            <button disabled={busy || hint === 3} onClick={() => h(hint + 1)}>
              <Lightbulb size={18} />
              Gợi ý {hint}/3
            </button>
          </>
        )}
        {reaction && (
          <div className={'notice ' + reaction.kind}>{reaction.text}</div>
        )}
        {reaction?.kind === 'bad' && (
          <button disabled={busy} onClick={() => replay(wrong, reaction.line)}>
            Xem phản đòn
          </button>
        )}
        {msg && <p>{msg}</p>}
        {!drill && i > 0 && (
          <small>
            Đối thủ vừa đi {moves[i - 1].san} · {moves[i - 1].goal}
          </small>
        )}
        {i > 0 && (
          <div className="history">
            {moves.slice(0, i).map((m, j) => (
              <span key={j}>
                {j % 2 === 0 && <small>{j / 2 + 1}.</small>}
                {m.san}
              </span>
            ))}
          </div>
        )}
        <button
          disabled={busy}
          onClick={() => {
            go(startAt)
            set('')
            h(0)
            fail(false)
          }}
        >
          <RotateCcw size={16} /> Đi lại
        </button>
      </div>
    </div>
  )
}

